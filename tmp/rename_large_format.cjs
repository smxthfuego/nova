
const fs = require('fs');
const filePath = 'd:/nova-decorative/src/data/categories/large-format.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

data.forEach(product => {
    product.name = `${product.id} Self Adhesive wall panels 20x40 inch`;
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log('Updated large-format.json');
