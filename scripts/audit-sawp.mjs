import fs from 'fs';
import path from 'path';

async function auditSAWP() {
  const imagesDir = path.join(process.cwd(), 'public', 'productimages', 'SAWP');
  const jsonFilePath = path.join(process.cwd(), 'src/data/categories/self-adhesive.json');

  console.log("--- 1. Reading Image Folders ---");
  const folders = fs.readdirSync(imagesDir).filter(f => fs.statSync(path.join(imagesDir, f)).isDirectory());
  const allImages = [];
  for (const f of folders) {
      const files = fs.readdirSync(path.join(imagesDir, f)).filter(file => file.match(/\.(webp|jpg|png|jpeg)$/i));
      allImages.push(...files.map(file => `/productimages/SAWP/${f}/${file}`));
  }
  console.log(`Found ${folders.length} product folders containing ${allImages.length} images total.`);

  console.log("\n--- 2. Reading Generated JSON ---");
  const data = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
  const mappedImages = new Set();
  data.forEach(p => p.variants.forEach(v => v.images.forEach(img => mappedImages.add(img))));
  
  console.log(`Found ${data.length} products in JSON with ${data.reduce((acc, p) => acc + p.variants.length, 0)} total variants.`);
  console.log(`${mappedImages.size} unique images mapped in JSON.`);

  const unmapped = allImages.filter(img => !mappedImages.has(img));
  if (unmapped.length > 0) {
      console.log(`\n❌ UNMAPPED IMAGES (${unmapped.length}):`);
      console.log(unmapped.slice(0, 20));
      if (unmapped.length > 20) console.log("...");
  } else {
      console.log("\n✅ All images perfectly mapped!");
  }
}

auditSAWP().catch(console.error);
