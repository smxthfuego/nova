import fs from 'fs';
import path from 'path';

async function processData() {
  const xlsx = (await import('xlsx')).default || await import('xlsx');
  
  const excelFilePath = path.join(process.cwd(), 'public', '20x20inch self adhesive.xlsx');
  const imagesDir = path.join(process.cwd(), 'public', 'productimages', 'SAWP');
  const outputFilePath = path.join(process.cwd(), 'src/data/categories/self-adhesive.json');

  console.log(`[SAWP DISCOVERY] Merging Excel data into full image folder scan...`);
  const workbook = xlsx.readFile(excelFilePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rawData = xlsx.utils.sheet_to_json(sheet, { defval: "" });

  const excelDb = new Map();
  let lastProductCode = null;
  let lastBaseSpecs = {};

  for (const row of rawData) {
      if (row['ID'] === 'ID' || row['Product Title'] === 'Product Title') continue;
      const title = row['Product Title']?.toString().trim();
      if (title && title !== "") {
          lastProductCode = title;
          lastBaseSpecs = {
              features: row['Features'] ? row['Features'].split(',').map(f => f.trim()) : ["Lightweight", "Moisture Proof", "Easy Installation", "Class A Fire Rated"],
              applications: row['Applications'] ? row['Applications'].split(',').map(a => a.trim()).filter(Boolean) : ["Residential", "Commercial", "Hospitality"],
              size: row['Size'] || "20x20 Inch",
              thickness: row['Material Thikness'] || "0.50mm",
              material: row['Material'] || "PVC",
              finish: row['Finish'] || "Metallic/Antique"
          };
          if (!excelDb.has(lastProductCode)) {
              excelDb.set(lastProductCode, { specs: lastBaseSpecs, variants: [] });
          }
      }
      const colorName = row['Main Color Name']?.toString().trim();
      if (lastProductCode && colorName && colorName !== "" && colorName !== "Main Color Name") {
          excelDb.get(lastProductCode).variants.push({
              color: colorName,
              specs: {
                  ...lastBaseSpecs,
                  ...(row['Features'] ? { features: row['Features'].split(',').map(f => f.trim()) } : {}),
                  ...(row['Applications'] ? { applications: row['Applications'].split(',').map(a => a.trim()).filter(Boolean) } : {}),
              }
          });
      }
  }

  const finalProducts = [];
  const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (!fs.existsSync(imagesDir)) return;
  const folders = fs.readdirSync(imagesDir).filter(f => fs.statSync(path.join(imagesDir, f)).isDirectory());

  for (const folder of folders) {
      const productDir = path.join(imagesDir, folder);
      const allFiles = fs.readdirSync(productDir).filter(f => f.match(/\.(webp|jpg|png|jpeg)$/i));
      const mainImages = allFiles.filter(f => !f.toLowerCase().includes('side view'));
      const sideViews = allFiles.filter(f => f.toLowerCase().includes('side view'));
      if (mainImages.length === 0) continue;

      const code = folder;
      const excelInfo = excelDb.get(code) || { specs: { features: ["Lightweight", "Moisture Proof", "Easy Installation", "Class A Fire Rated"], applications: ["Residential", "Commercial", "Hospitality"], size: "20x20 Inch", thickness: "0.50mm", material: "PVC", finish: "Metallic/Antique" }, variants: [] };
      const normCode = normalize(code);

      const matchedVariants = [];

      for (const main of mainImages) {
          const normMain = normalize(main);
          const colorPartOfFile = normMain.replace(normCode, '');
          
          let bestMatch = null;
          let bestScore = -1;
          
          for (const excelVar of excelInfo.variants) {
              const normExcel = normalize(excelVar.color);
              let score = 0;
              if (colorPartOfFile === normExcel) score = 100;
              else if (colorPartOfFile.includes(normExcel) || normExcel.includes(colorPartOfFile)) score = 50;
              else {
                  const excelWords = excelVar.color.toLowerCase().split(/[\s\-]/).filter(w => w.length > 2);
                  const fileWords = main.toLowerCase().split(/[\s\-]/).filter(w => w.length > 2 && !w.includes(code.toLowerCase()));
                  const overlap = excelWords.filter(w => fileWords.some(fw => fw.includes(w) || w.includes(fw)));
                  if (overlap.length > 0) score = 20 * overlap.length;
              }
              
              if (score > bestScore) {
                  bestScore = score;
                  bestMatch = excelVar;
              }
          }

          let finalColorName = "";
          let finalSpecs = {};

          if (bestMatch && bestScore >= 40) {
              finalColorName = bestMatch.color;
              finalSpecs = bestMatch.specs;
          } else {
              const nameWithoutExt = path.parse(main).name;
              finalColorName = nameWithoutExt.replace(new RegExp(`^${code.replace(/([a-zA-Z])([0-9]+)/, '$1\\s*$2')}\\s*-\\s*`, 'i'), '');
              if (finalColorName === nameWithoutExt && nameWithoutExt.includes('-')) {
                  finalColorName = nameWithoutExt.split('-').slice(1).join('-').trim();
              }
              finalSpecs = excelInfo.specs;
          }

          const mainBase = path.parse(main).name;
          const gallery = [`/productimages/SAWP/${code}/${main}`];
          for (const side of sideViews) {
              if (side.startsWith(mainBase)) {
                  gallery.push(`/productimages/SAWP/${code}/${side}`);
              }
          }

          matchedVariants.push({
              id: `SAWP-${code}-${matchedVariants.length + 1}`,
              colorName: finalColorName,
              image: `/productimages/SAWP/${code}/${main}`,
              images: gallery,
              specs: finalSpecs
          });
      }

      finalProducts.push({
          id: `SAWP-${code}`,
          name: `${code} Self-Adhesive Wall Panel`,
          category: "self-adhesive",
          priceRange: "₹₹₹",
          image: matchedVariants[0].image,
          colorName: matchedVariants[0].colorName,
          variants: matchedVariants,
          description: `Premium 20x20 inch self-adhesive wall panel (${code}). Easy peel-and-stick installation for elegant home renovations.`,
          features: excelInfo.specs.features,
          specs: {
              size: excelInfo.specs.size,
              thickness: excelInfo.specs.thickness,
              material: excelInfo.specs.material,
              finish: excelInfo.specs.finish,
              weight: "200g/panel"
          },
          applications: excelInfo.specs.applications
      });
  }

  console.log(`\nSUCCESS: Processed ${finalProducts.length} Products with ${finalProducts.reduce((acc, p) => acc + p.variants.length, 0)} total variants.`);
  fs.writeFileSync(outputFilePath, JSON.stringify(finalProducts, null, 2));
}

processData().catch(console.error);
