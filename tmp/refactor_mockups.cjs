
const fs = require('fs');
const path = require('path');

const categoriesDir = 'd:/nova-decorative/src/data/categories';
const jsonFiles = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.json'));

jsonFiles.forEach(file => {
    const filePath = path.join(categoriesDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let modified = false;

    data.forEach(product => {
        if (!product.variants) return;

        const mockupVariants = product.variants.filter(v => 
            v.colorName && v.colorName.toLowerCase().includes('mockup')
        );

        if (mockupVariants.length > 0) {
            console.log(`Processing product ${product.id} in ${file}: Found ${mockupVariants.length} mockup variants`);
            
            // Extract images
            const extraImages = mockupVariants.flatMap(v => [v.image, ...(v.images || [])]);
            const uniqueExtra = [...new Set(extraImages)].filter(img => !!img);

            // Update product.extraImages
            product.extraImages = [...(product.extraImages || []), ...uniqueExtra];
            product.extraImages = [...new Set(product.extraImages)];

            // Remove from variants
            product.variants = product.variants.filter(v => 
                !v.colorName || !v.colorName.toLowerCase().includes('mockup')
            );

            // If primary image was mockup, fix it
            const isMockupPrimary = product.image && product.image.toLowerCase().includes('mockup');
            const isMockupColorName = product.colorName && product.colorName.toLowerCase().includes('mockup');

            if (isMockupPrimary || isMockupColorName) {
                if (product.variants.length > 0) {
                    product.image = product.variants[0].image;
                    product.colorName = product.variants[0].colorName;
                } else {
                    // If NO variants left, we might have a problem, but usually there are real colors.
                    console.warn(`Product ${product.id} has NO variants left after removing mockups!`);
                }
            }

            modified = true;
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        console.log(`Updated ${file}`);
    }
});
