import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

const wb = XLSX.readFile('public/3dwallpanel.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const rawData = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
const rows = rawData.filter(row => row.some(cell => cell !== '' && cell !== null && cell !== undefined));

// Parse products
const products = [];
let currentProduct = null;
for (const row of rows) {
    if (row[0] === 'ID') continue;
    const modelId = row[1];
    if (modelId && typeof modelId === 'number') {
        currentProduct = {
            id: String(modelId),
            name: `3D Wall Panel ${modelId}`,
            category: '3d-wall-panels',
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

function normalize(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function stripQualifiers(name) {
    return name
        .replace(/\.webp$/i, '')
        .replace(/^\d+\s*/, '')                                   // strip leading model ID
        .trim()
        .replace(/@300x-100/gi, '')                               // strip resolution suffix
        .replace(/\s+gold\s+mirror\b/gi, '')                      // "gold mirror" 
        .replace(/\s+gold\b(?!\s+mirror)/gi, '')                  // standalone "gold" (not "gold mirror" — already stripped)
        .replace(/\s+mi+r+or\b/gi, '')                            // mirror, miirror, miroor, mrrior
        .replace(/\s+mockup\b(\s+\d+)?/gi, '')                    // mockup, mockup 2
        .replace(/\s+new\b/gi, '')
        .trim();
}

function findMatchingImage(files, modelId, colorName) {
    const normColor = normalize(colorName);

    // Build fileMap: normalized stripped color => filename (first match wins)
    const fileMap = {};
    for (const file of files) {
        const stripped = stripQualifiers(file);
        const key = normalize(stripped);
        if (key && !fileMap[key]) fileMap[key] = file;
    }

    // Exact match after stripping
    if (fileMap[normColor]) return fileMap[normColor];

    // Synonym groups: all known spellings for each color
    const synonymGroups = [
        ['white'],
        ['moccasin', 'moocasin', 'mocassin'],
        ['chutneygreen', 'chautneygreen', 'chatnygreen', 'chatneygreen', 'chtuneygreen', 'chutenygreen'],
        ['steel'],
        ['mintcrush', 'mintcush', 'mitcrush'],                    // "Mit Crush" typo in 718
        ['almondsand', 'almmondsand', 'alomdsand', 'alomand'],    // "Alomnd Sand" in 706
        ['velourgray', 'velorgray'],
    ];

    for (const group of synonymGroups) {
        if (group.includes(normColor)) {
            for (const alt of group) {
                if (fileMap[alt]) return fileMap[alt];
            }
        }
    }

    // Keyword fallback with aliases
    const keywordAliases = {
        'chutney': ['chutney', 'chautney', 'chtuney', 'chatney', 'chatny', 'chuteny'],
        'moccasin': ['moccasin', 'moocasin', 'mocassin'],
        'almond':   ['almond', 'almmond', 'alomnd', 'alomand'],
        'velour':   ['velour', 'velor'],
        'mint':     ['mint', 'mit'],
        'steel':    ['steel'],
        'white':    ['white'],
    };

    const mainKeyword = colorName.toLowerCase().split(/\s+/)[0];
    const keywordsToTry = keywordAliases[mainKeyword] || [mainKeyword];

    for (const kw of keywordsToTry) {
        for (const file of files) {
            if (file.toLowerCase().includes(kw)) return file;
        }
    }

    // Generic model-only fallback (e.g. "702.webp")
    for (const file of files) {
        if (file.toLowerCase() === `${modelId}.webp`) return file;
    }

    return null;
}


const imgBaseDir = path.join(process.cwd(), 'public', 'productimages', '3d wall panels');
const webBasePath = '/productimages/3d wall panels';

const finalProducts = products.map(product => {
    const modelDir = path.join(imgBaseDir, product.id);
    let imageFiles = [];
    try {
        imageFiles = fs.readdirSync(modelDir).filter(f => f.endsWith('.webp'));
    } catch (e) {
        console.warn(`Warning: No directory for model ${product.id}`);
    }

    const allColors = [product.colorName, ...product.variants.map(v => v.colorName)];
    const usedFiles = new Set();
    const variants = [];

    for (let i = 0; i < allColors.length; i++) {
        const colorName = allColors[i];
        const available = imageFiles.filter(f => !usedFiles.has(f));
        const matchedFile = findMatchingImage(available, product.id, colorName);

        if (matchedFile) {
            usedFiles.add(matchedFile);
            // Try to also find the Mockup/large image as a second image
            const mockupFile = imageFiles.find(f =>
                f !== matchedFile &&
                /mockup/i.test(f) &&
                f.startsWith(product.id)
            );
            const imagePath = `${webBasePath}/${product.id}/${matchedFile}`;
            const images = mockupFile
                ? [imagePath, `${webBasePath}/${product.id}/${mockupFile}`]
                : [imagePath];

            variants.push({ id: `${product.id}-${i + 1}`, colorName, image: imagePath, images });
        } else {
            console.warn(`  MISS: model ${product.id}, color "${colorName}" | files: ${available.join(', ')}`);
            variants.push({ id: `${product.id}-${i + 1}`, colorName, image: '', images: [] });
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
        variants,
        description: 'Architectural 3D wall panels that add depth and texture to any space. Easy glue-up installation with stunning geometric detailing in premium PVC.',
        features: product.features,
        specs: {
            size: product.size,
            thickness: product.thickness,
            material: product.material,
            finish: product.finish,
            weight: '0.2kg/panel'
        },
        applications: product.applications
    };
});

const outputPath = path.join(process.cwd(), 'src', 'data', 'categories', '3d-wall-panels.json');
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
