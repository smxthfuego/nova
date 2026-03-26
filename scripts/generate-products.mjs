import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

const wb = XLSX.readFile('public/20x40inch self adhesive.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const rawData = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
const rows = rawData.filter(row => row.some(cell => cell !== '' && cell !== null && cell !== undefined));

const products = [];
let currentProduct = null;

for (const row of rows) {
    if (row[0] === 'ID') continue;
    const modelId = row[1];
    if (modelId && typeof modelId === 'number') {
        currentProduct = {
            id: String(modelId),
            name: `20x40 Self Adhesive Panel ${modelId}`,
            category: 'large-format',
            priceRange: '',
            colorName: String(row[5]).trim(),
            material: String(row[6]).trim(),
            finish: String(row[7]).trim(),
            size: String(row[8]).trim(),
            thickness: String(row[9]).trim(),
            features: String(row[11]).split(',').map(f => f.trim()),
            applications: String(row[12]).split(',').map(a => a.trim()),
            variants: []
        };
        products.push(currentProduct);
    } else if (currentProduct && row[5] && String(row[5]).trim()) {
        currentProduct.variants.push({ colorName: String(row[5]).trim() });
    }
}

const imgBaseDir = path.join(process.cwd(), 'public', 'productimages', '20x40');
const webBasePath = '/productimages/20x40';

// Normalize a string for comparison: lowercase, collapse spaces, remove special chars
function normalize(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Build a lookup of known color keywords for fuzzy matching
function findMatchingImage(files, modelId, colorName) {
    const normColor = normalize(colorName);
    
    // Build a reverse lookup: normalized file color => file
    // Strip ANY leading digits (not just our model ID), so misnamed files still match
    const fileMap = {};
    for (const file of files) {
        const filePart = file.replace(/\.webp$/i, '');
        const colorPart = filePart.replace(/^\d+\s*/, '').trim();
        if (colorPart) {
            fileMap[normalize(colorPart)] = file;
        }
    }
    
    // Strategy 1: Direct normalized match
    if (fileMap[normColor]) return fileMap[normColor];
    
    // Strategy 2: Known spelling mappings (color => all known file spellings)
    const synonymGroups = [
        ['white'],
        ['moccasin', 'moocasin', 'moccsiin', 'moccsin'],
        ['chutneygreen', 'chatnygreen', 'chataneygreen', 'chatanygreen', 'chatneygreen', 'chtuneygreen'],
        ['steel'],
        ['mintcrush', 'mintcush'],
        ['almondsand', 'almmondsand'],
        ['velourgray', 'velorgray'],
        ['antiquegold'],
        // Metallic / Silver / Gold Mirror variants
        ['whitegold', 'whitemirror', 'whitegoldmirror'],
        ['moccasinsilver', 'moocasinsilver', 'moccsinsilver', 'moccasingoldmirror', 'moccsiingoldmirror'],
        ['chutneygreensilver', 'chtuneygreensilver', 'chutneygreengoldmirror', 'chtuneygreengoldmirror', 'chatnygreensilver', 'chatneygreensilver', 'chatneygreengoldmirror'],
        ['steelsilver', 'steelgoldmirror'],
        ['mintcrushsilver', 'mintcrushgoldmirror', 'mintcushsilver'],
        ['almondsandsilver', 'almondsilver', 'almondsandgoldmirror', 'alomandsilver'],
        ['velourgraysilver', 'velorgraysilver', 'velourgraygoldmirror'],
    ];
    
    for (const group of synonymGroups) {
        if (group.includes(normColor)) {
            for (const alt of group) {
                if (fileMap[alt]) return fileMap[alt];
            }
        }
    }
    
    // Strategy 3: Keyword-based partial matching with alias support
    const keywordAliases = {
        'chutney': ['chutney', 'chtuney', 'chatny', 'chatney', 'chatany'],
        'moccasin': ['moccasin', 'moocasin', 'moccsin', 'moccsiin'],
        'almond': ['almond', 'almmond', 'alomand'],
        'velour': ['velour', 'velor'],
    };
    
    const colorKeywords = colorName.toLowerCase().split(/\s+/);
    const mainKeyword = colorKeywords[0];
    const keywordsToTry = keywordAliases[mainKeyword] || [mainKeyword];
    
    for (const kw of keywordsToTry) {
        for (const file of files) {
            const lowerFile = file.toLowerCase();
            if (lowerFile.includes(kw)) return file;
        }
    }
    
    // Strategy 4: For generic files like "616.webp"
    for (const file of files) {
        const lowerFile = file.toLowerCase();
        if (lowerFile === `${modelId}.webp`) return file;
    }
    
    return null;
}

const finalProducts = products.map((product) => {
    const modelDir = path.join(imgBaseDir, product.id);
    let imageFiles = [];
    
    try {
        imageFiles = fs.readdirSync(modelDir).filter(f => f.endsWith('.webp'));
    } catch (e) {
        console.warn(`Warning: No image directory for model ${product.id}`);
    }
    
    const allColors = [product.colorName, ...product.variants.map(v => v.colorName)];
    const usedFiles = new Set();
    
    const variants = [];
    for (let i = 0; i < allColors.length; i++) {
        const colorName = allColors[i];
        // Filter out already-used files to avoid duplicates
        const availableFiles = imageFiles.filter(f => !usedFiles.has(f));
        const matchedFile = findMatchingImage(availableFiles, product.id, colorName);
        
        if (matchedFile) {
            usedFiles.add(matchedFile);
            // Use spaces directly - browsers handle them fine in src attributes
            const imagePath = `${webBasePath}/${product.id}/${matchedFile}`;
            variants.push({
                id: `${product.id}-${i + 1}`,
                colorName: colorName,
                image: imagePath,
                images: [imagePath]
            });
        } else {
            console.warn(`  MISS: model ${product.id}, color "${colorName}" | Files: ${availableFiles.map(f => f.replace('.webp','')).join(', ')}`);
            variants.push({
                id: `${product.id}-${i + 1}`,
                colorName: colorName,
                image: '',
                images: []
            });
        }
    }
    
    const mainImage = variants[0]?.image || '';
    
    return {
        id: product.id,
        name: product.name,
        category: product.category,
        priceRange: product.priceRange,
        image: mainImage,
        colorName: product.colorName,
        variants: variants,
        description: 'Grand scale self-adhesive panels for expansive feature walls. Peel, stick, and transform your space with premium 20x40 inch panels in stunning matte finishes.',
        features: product.features,
        specs: {
            size: product.size,
            thickness: product.thickness,
            material: product.material,
            finish: product.finish,
            weight: '0.3kg/panel'
        },
        applications: product.applications
    };
});

const outputPath = path.join(process.cwd(), 'src', 'data', 'categories', 'large-format.json');
fs.writeFileSync(outputPath, JSON.stringify(finalProducts, null, 4));

let total = 0, missing = 0;
for (const p of finalProducts) {
    for (const v of p.variants) {
        total++;
        if (!v.image) missing++;
    }
}
console.log(`Generated ${finalProducts.length} products, ${total} variants total.`);
console.log(missing > 0 ? `WARNING: ${missing} variants missing images!` : '✅ All variants have images!');
console.log(`Written to: ${outputPath}`);
