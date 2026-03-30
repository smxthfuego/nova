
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
        // Find the directory from the current image path
        if (!product.image) return;
        
        const imgPath = product.image;
        const dirPath = path.dirname(imgPath);
        const fullDirPath = path.join(publicDir, dirPath);

        if (fs.existsSync(fullDirPath)) {
            const files = fs.readdirSync(fullDirPath);
            const mockupFiles = files.filter(f => {
                const lower = f.toLowerCase();
                return lower.includes('mockup') || lower.includes('mock up');
            });

            if (mockupFiles.length > 0) {
                const webPaths = mockupFiles.map(f => path.join(dirPath, f).replace(/\\/g, '/'));
                
                if (!product.extraImages) product.extraImages = [];
                
                let newlyAdded = false;
                webPaths.forEach(wp => {
                    if (!product.extraImages.includes(wp)) {
                        product.extraImages.push(wp);
                        newlyAdded = true;
                        modified = true;
                    }
                });
                
                if (newlyAdded) {
                    console.log(`Discovered ${mockupFiles.length} mockups for product ${product.id} in folder ${fullDirPath}`);
                }
            }
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`Updated ${file} with discovered mockups`);
    }
});
