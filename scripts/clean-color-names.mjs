import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to clean color names
function cleanColorName(colorName) {
  if (!colorName || colorName === 'N/A' || colorName === '') {
    return colorName;
  }
  
  // Remove @300x-100 or similar patterns
  let cleaned = colorName.replace(/@\d+x-?\d+/g, '');
  
  // Remove standalone numbers at the end
  cleaned = cleaned.replace(/\s+\d+$/g, '');
  
  // Trim whitespace
  cleaned = cleaned.trim();
  
  // Capitalize first letter of each word for consistency
  cleaned = cleaned
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
  
  // Fix common typos
  cleaned = cleaned.replace(/Miirror/g, 'Mirror');
  cleaned = cleaned.replace(/Miroor/g, 'Mirror');
  
  return cleaned;
}

// Function to process a JSON file
function processJsonFile(filePath) {
  console.log(`\nProcessing: ${filePath}`);
  
  const content = fs.readFileSync(filePath, 'utf8');
  const products = JSON.parse(content);
  
  let changeCount = 0;
  const colorMap = new Map(); // Track unique colors
  
  products.forEach(product => {
    // Clean main colorName
    if (product.colorName) {
      const original = product.colorName;
      const cleaned = cleanColorName(original);
      if (original !== cleaned) {
        console.log(`  ${product.id}: "${original}" -> "${cleaned}"`);
        product.colorName = cleaned;
        changeCount++;
      }
      if (cleaned && cleaned !== 'N/A') {
        colorMap.set(cleaned.toLowerCase(), cleaned);
      }
    }
    
    // Clean variant colorNames
    if (product.variants && Array.isArray(product.variants)) {
      product.variants.forEach(variant => {
        if (variant.colorName) {
          const original = variant.colorName;
          const cleaned = cleanColorName(original);
          if (original !== cleaned) {
            console.log(`  ${variant.id}: "${original}" -> "${cleaned}"`);
            variant.colorName = cleaned;
            changeCount++;
          }
          if (cleaned && cleaned !== 'N/A') {
            colorMap.set(cleaned.toLowerCase(), cleaned);
          }
        }
      });
    }
  });
  
  // Write back to file
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf8');
  
  console.log(`\n✓ Changes made: ${changeCount}`);
  console.log(`✓ Unique colors found: ${colorMap.size}`);
  console.log(`\nUnique colors in this file:`);
  Array.from(colorMap.values()).sort().forEach(color => {
    console.log(`  - ${color}`);
  });
  
  return { changeCount, colors: Array.from(colorMap.values()) };
}

// Main execution
const categoryDir = path.join(__dirname, '../src/data/categories');
const jsonFiles = [
  '3d-wall-panels.json',
  'wall-panels.json',
  'large-format.json',
  'self-adhesive.json',
  'jharukha.json',
  'ganesh-decor.json',
  'fire-rated-ribbon.json',
  'accessories.json',
  '2x2-ceiling-tiles.json',
  'ceiling-tiles.json'
];

console.log('='.repeat(60));
console.log('COLOR NAME CLEANUP SCRIPT');
console.log('='.repeat(60));

let totalChanges = 0;
const allColors = new Set();

jsonFiles.forEach(file => {
  const filePath = path.join(categoryDir, file);
  if (fs.existsSync(filePath)) {
    const result = processJsonFile(filePath);
    totalChanges += result.changeCount;
    result.colors.forEach(color => allColors.add(color));
  } else {
    console.log(`\nSkipping (not found): ${file}`);
  }
});

console.log('\n' + '='.repeat(60));
console.log(`SUMMARY`);
console.log('='.repeat(60));
console.log(`Total changes: ${totalChanges}`);
console.log(`Total unique colors across all files: ${allColors.size}`);
console.log(`\nAll unique colors:`);
Array.from(allColors).sort().forEach(color => {
  console.log(`  - ${color}`);
});
console.log('\n✓ Cleanup complete!');
