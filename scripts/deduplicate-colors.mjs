import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mapping of typos and variations to correct names
const colorCorrections = {
  // Typos
  'Alomnd Sand': 'Almond Sand',
  'Chautney Green Mirror': 'Chutney Green Mirror',
  'Chuteny Green': 'Chutney Green',
  'Chatney Green Gold Mirror': 'Chutney Green Gold Mirror',
  'Mit Crush Mirror': 'Mint Crush Mirror',
  'Mint Crush Mrrior': 'Mint Crush Mirror',
  'Mocassin': 'Moccasin',
  'Moaccsin': 'Moccasin',
  'Velor Gray': 'Velour Gray',
  'Velor Gray New': 'Velour Gray New',
  'White Mocuup': 'White',
  'Rustic Paina Mirror': 'Rustic Patina Mirror',
  
  // Standardize variations
  'Matt White': 'Matte White',
  'Velour Gray (new)': 'Velour Gray New',
  'Almond Sand (new)': 'Almond Sand New',
  
  // Remove product IDs from color names
  '704 Chutney Green': 'Chutney Green',
  
  // Standardize spacing
  'Velour Gray Gold  Mirror': 'Velour Gray Gold Mirror',
  'Glamor  White - Copper': 'Glamor White - Copper',
};

// Function to correct color names
function correctColorName(colorName) {
  if (!colorName || colorName === 'N/A' || colorName === '') {
    return colorName;
  }
  
  // Apply corrections
  if (colorCorrections[colorName]) {
    return colorCorrections[colorName];
  }
  
  return colorName;
}

// Function to process a JSON file
function processJsonFile(filePath) {
  console.log(`\nProcessing: ${filePath}`);
  
  const content = fs.readFileSync(filePath, 'utf8');
  const products = JSON.parse(content);
  
  let changeCount = 0;
  const colorMap = new Map();
  
  products.forEach(product => {
    // Correct main colorName
    if (product.colorName) {
      const original = product.colorName;
      const corrected = correctColorName(original);
      if (original !== corrected) {
        console.log(`  ${product.id}: "${original}" -> "${corrected}"`);
        product.colorName = corrected;
        changeCount++;
      }
      if (corrected && corrected !== 'N/A') {
        colorMap.set(corrected.toLowerCase(), corrected);
      }
    }
    
    // Correct variant colorNames
    if (product.variants && Array.isArray(product.variants)) {
      product.variants.forEach(variant => {
        if (variant.colorName) {
          const original = variant.colorName;
          const corrected = correctColorName(original);
          if (original !== corrected) {
            console.log(`  ${variant.id}: "${original}" -> "${corrected}"`);
            variant.colorName = corrected;
            changeCount++;
          }
          if (corrected && corrected !== 'N/A') {
            colorMap.set(corrected.toLowerCase(), corrected);
          }
        }
      });
    }
  });
  
  // Write back to file
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf8');
  
  console.log(`\n✓ Corrections made: ${changeCount}`);
  console.log(`✓ Unique colors: ${colorMap.size}`);
  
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
console.log('COLOR NAME DEDUPLICATION SCRIPT');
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
console.log(`Total corrections: ${totalChanges}`);
console.log(`Total unique colors: ${allColors.size}`);
console.log(`\nAll unique colors (sorted):`);
Array.from(allColors).sort().forEach(color => {
  console.log(`  - ${color}`);
});
console.log('\n✓ Deduplication complete!');
