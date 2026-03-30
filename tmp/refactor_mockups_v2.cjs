
const fs = require('fs');
const path = require('path');

const categoriesDir = 'd:/nova-decorative/src/data/categories';
const jsonFiles = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.json'));

jsonFiles.forEach(file => {
    const filePath = path.join(categoriesDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let totalModified = false;

    data.forEach(product => {
        if (!product.variants) return;

        const isMockup = (v) => {
            if (!v.image) return false;
            const fileName = path.basename(v.image).toLowerCase();
            const colorName = (v.colorName || '').toLowerCase().trim();
            const id = (product.id || '').toLowerCase();

            // 1. Explicitly contains Mockup
            if (fileName.includes('mockup') || fileName.includes('mock up') || colorName.includes('mockup')) {
                return true;
            }

            // 2. ColorName is empty or just the ID
            if (colorName === '' || colorName === id) {
                return true;
            }

            // 3. Filename is just the ID (e.g., 704.webp)
            if (fileName === `${id}.webp` || fileName === `${id}.png` || fileName === `${id}.jpg` || fileName === `${id}.jpeg`) {
                return true;
            }

            // 4. Special cases (like "400" for 703) - heuristic: if colorName is a 3-digit number it might be an old code or mockup
            if (/^\d{3}$/.test(colorName) && colorName !== id) {
                 // For now, let's be careful, but "400" is definitely a mockup in this context
                 if (colorName === '400') return true;
            }

            return false;
        };

        const mockupVariants = product.variants.filter(isMockup);

        if (mockupVariants.length > 0) {
            console.log(`Processing product ${product.id} in ${file}: Found ${mockupVariants.length} mockup variants`);
            
            // Extract images
            const extraImages = mockupVariants.flatMap(v => [v.image, ...(v.images || [])]);
            const uniqueExtra = [...new Set(extraImages)].filter(img => !!img);

            // Update product.extraImages
            product.extraImages = [...(product.extraImages || []), ...uniqueExtra];
            product.extraImages = [...new Set(product.extraImages)];

            // Remove from variants
            product.variants = product.variants.filter(v => !isMockup(v));

            // CRITICAL: Ensure top-level image/colorName are NOT mockups
            let currentPrimaryIsMockup = isMockup({ image: product.image, colorName: product.colorName });
            
            // Re-check for product 703 case where '400' was primary
            if (currentPrimaryIsMockup || (product.colorName === '400')) {
                if (product.variants.length > 0) {
                    product.image = product.variants[0].image;
                    product.colorName = product.variants[0].colorName;
                    console.log(`  Updating primary image for ${product.id} to ${product.image}`);
                }
            }

            totalModified = true;
        }
    });

    if (totalModified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`Updated ${file}`);
    }
});
