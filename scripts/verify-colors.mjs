import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to extract colors from a JSON file
function extractColors(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const products = JSON.parse(content);
  
  const colors = new Set();
  const issues = [];
  
  products.forEach(product => {
    // Check main colorName
    if (product.colorName) {
      const color = product.colorName;
      
      // Check for issues
      if (color.includes('@')) {
        issues.push(`${product.id}: Contains @ symbol: "${color}"`);
      }
      if (/\s\d+$/.test(color) && !color.includes('-')) {
        issues.push(`${product.id}: Ends with number: "${color}"`);
      }
      if (color !== 'N/A' && color !== '') {
        colors.add(color);
      }
    }
    
    // Check variant colorNames
    if (product.variants && Array.isArray(product.variants)) {
      product.variants.forEach(variant => {
        if (variant.colorName) {
          const color = variant.colorName;
          
          // Check for issues
          if (color.includes('@')) {
            issues.push(`${variant.id}: Contains @ symbol: "${color}"`);
          }
          if (/\s\d+$/.test(color) && !color.includes('-')) {
            issues.push(`${variant.id}: Ends with number: "${color}"`);
          }
          if (color !== 'N/A' && color !== '') {
            colors.add(color);
          }
        }
      });
    }
  });
  
  return { colors: Array.from(colors), issues };
}

// Main execution
const categoryDir = path.join(__dirname, '../src/data/categories');
const jsonFiles = [
  { file: '3d-wall-panels.json', category: '3D Wall Panels' },
  { file: 'wall-panels.json', category: 'Decorative Wall Panels' },
  { file: 'large-format.json', category: 'Large Format (20x40)' },
  { file: 'self-adhesive.json', category: 'Self Adhesive' },
  { file: 'jharukha.json', category: 'Jharukha' },
  { file: 'ganesh-decor.json', category: 'Ganesh Decor' },
  { file: 'fire-rated-ribbon.json', category: 'Fire Rated Ribbon' },
  { file: 'accessories.json', category: 'Accessories' },
  { file: '2x2-ceiling-tiles.json', category: '2x2 Ceiling Tiles' },
  { file: 'ceiling-tiles.json', category: 'Ceiling Tiles' }
];

console.log('='.repeat(70));
console.log('COLOR NAME VERIFICATION REPORT');
console.log('='.repeat(70));

const allColors = new Set();
let totalIssues = 0;

jsonFiles.forEach(({ file, category }) => {
  const filePath = path.join(categoryDir, file);
  if (fs.existsSync(filePath)) {
    console.log(`\n${category}`);
    console.log('-'.repeat(70));
    
    const { colors, issues } = extractColors(filePath);
    
    if (issues.length > 0) {
      console.log(`⚠️  ISSUES FOUND: ${issues.length}`);
      issues.forEach(issue => console.log(`   ${issue}`));
      totalIssues += issues.length;
    } else {
      console.log(`✓ No issues found`);
    }
    
    console.log(`✓ Unique colors: ${colors.length}`);
    if (colors.length > 0 && colors.length <= 20) {
      colors.sort().forEach(color => console.log(`   - ${color}`));
    }
    
    colors.forEach(color => allColors.add(color));
  }
});

console.log('\n' + '='.repeat(70));
console.log('SUMMARY');
console.log('='.repeat(70));
console.log(`Total unique colors across all categories: ${allColors.size}`);
console.log(`Total issues found: ${totalIssues}`);

if (totalIssues === 0) {
  console.log('\n✅ ALL COLOR NAMES ARE CLEAN AND PROPERLY FORMATTED!');
} else {
  console.log('\n⚠️  Some issues need to be addressed.');
}

console.log('\n' + '='.repeat(70));
console.log('ALL UNIQUE COLORS (SORTED)');
console.log('='.repeat(70));
Array.from(allColors).sort().forEach(color => {
  console.log(`  ${color}`);
});
