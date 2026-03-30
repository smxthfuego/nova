
const fs = require('fs');
const path = require('path');

const categoriesDir = 'd:/nova-decorative/src/data/categories';
const publicDir = 'd:/nova-decorative/public';
const jsonFiles = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.json'));

jsonFiles.forEach(file => {
    const filePath = path.join(categoriesDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let modified = false;

    data.forEach(product => {
        if (!product.image) return;
        
        const currentImages = new Set();
        (product.variants || []).forEach(v => {
            if (v.image) currentImages.add(v.image.toLowerCase());
            (v.images || []).forEach(img => currentImages.add(img.toLowerCase()));
        });
        (product.extraImages || []).forEach(img => currentImages.add(img.toLowerCase()));

        // Heuristic: The product folder is derived from the primary image path
        const dirPath = path.dirname(product.image);
        const fullDirPath = path.join(publicDir, dirPath);

        if (fs.existsSync(fullDirPath)) {
            const filesInFolder = fs.readdirSync(fullDirPath).filter(f => {
                const ext = path.extname(f).toLowerCase();
                return ['.webp', '.png', '.jpg', '.jpeg'].includes(ext);
            });

            filesInFolder.forEach(f => {
                const webPath = path.join(dirPath, f).replace(/\\/g, '/');
                if (!currentImages.has(webPath.toLowerCase())) {
                    if (!product.extraImages) product.extraImages = [];
                    product.extraImages.push(webPath);
                    currentImages.add(webPath.toLowerCase());
                    modified = true;
                    console.log(`Discovered lost image for ${product.id} in ${file}: ${webPath}`);
                }
            });
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`Updated ${file} with all discovered lost images`);
    }
});
