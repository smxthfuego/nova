import fs from 'fs';
import path from 'path';

async function audit() {
  const xlsx = (await import('xlsx')).default || await import('xlsx');
  
  const excelFilePath = path.join(process.cwd(), 'public', '2x2 ceiling tiles.xlsx');
  const imagesDir = path.join(process.cwd(), 'public', 'productimages', '2x2-ceiling-tiles');
  const jsonFilePath = path.join(process.cwd(), 'src', 'data', 'categories', '2x2-ceiling-tiles.json');

  let log = "";
  const write = (str) => { log += str + "\n"; console.log(str); };

  write("--- 1. Reading Excel Data ---");
  const workbook = xlsx.readFile(excelFilePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rawData = xlsx.utils.sheet_to_json(sheet);

  const excelProducts = new Set();
  let totalExcelVariants = 0;
  for (const row of rawData) {
      if (row['ID'] === 'ID' || row['Product Title'] === 'Product Title') continue;
      
      const title = row['Product Title']?.toString().trim();
      if (title && title.match(/^[a-zA-Z0-9_\-]+$/)) { 
          excelProducts.add(title);
      }
      if (row['Main Color Name']) {
          totalExcelVariants++;
      }
  }
  write(`Found ${excelProducts.size} distinct product codes in Excel.`);

  write("\n--- 2. Reading Image Folders ---");
  const folderProducts = new Set();
  let totalImagesFiles = 0;
  if (fs.existsSync(imagesDir)) {
      const folders = fs.readdirSync(imagesDir).filter(f => fs.statSync(path.join(imagesDir, f)).isDirectory());
      for (const f of folders) {
          folderProducts.add(f);
          const files = fs.readdirSync(path.join(imagesDir, f)).filter(file => file.endsWith('.webp') || file.endsWith('.jpg') || file.endsWith('.png'));
          totalImagesFiles += files.length;
      }
      write(`Found ${folders.length} product folders containing ${totalImagesFiles} images total.`);
  }

  write("\n--- 3. Reading Generated JSON ---");
  let jsonProducts = new Set();
  let totalJsonVariants = 0;
  let totalJsonGalleryImages = 0;
  
  if (fs.existsSync(jsonFilePath)) {
      const data = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
      for (const item of data) {
          jsonProducts.add(item.id);
          totalJsonVariants += item.variants.length;
          for (const v of item.variants) {
              totalJsonGalleryImages += v.images.length;
          }
      }
      write(`Found ${data.length} products in JSON with ${totalJsonVariants} total variants and ${totalJsonGalleryImages} gallery images mapped.`);
  }

  write("\n--- 4. Discrepancy Analysis ---");
  
  const missedFromExcelToFolder = [...excelProducts].filter(x => !folderProducts.has(x));
  if (missedFromExcelToFolder.length > 0) {
      write(`\n❌ Products in Excel but NO image folder exists: ${missedFromExcelToFolder.join(', ')}`);
  } else {
      write(`\n✅ All Excel products have corresponding image folders.`);
  }

  const missedFromFolderToExcel = [...folderProducts].filter(x => !excelProducts.has(x));
  if (missedFromFolderToExcel.length > 0) {
      write(`\n⚠️ Products with image folders but NOT specifically listed as main Title in Excel: ${missedFromFolderToExcel.join(', ')}`);
  }

  const missedFromJson = [...folderProducts].filter(x => !jsonProducts.has(x));
  if (missedFromJson.length > 0) {
      write(`\n❌ Folders skipped entirely during JSON generation: ${missedFromJson.join(', ')}`);
  } else {
      write(`\n✅ All image folders were successfully processed into JSON.`);
  }

  const unmappedCount = totalImagesFiles - totalJsonGalleryImages;
  write(`\nTotal Images in folders: ${totalImagesFiles}`);
  write(`Total Images mapped in JSON: ${totalJsonGalleryImages}`);
  if (unmappedCount > 0) {
      write(`⚠️ ${unmappedCount} images were NOT mapped to a variant gallery. This usually means a side-view could not be perfectly matched to a main view prefix.`);
  } else if (unmappedCount < 0) {
      write(`❌ BUG: Mapped more images than exist.`);
  } else {
      write(`✅ 100% of image files were mapped strictly!`);
  }

  fs.writeFileSync(path.join(process.cwd(), 'audit-log2.txt'), log);
  write("Log saved to audit-log2.txt");
}

audit().catch(console.error);
