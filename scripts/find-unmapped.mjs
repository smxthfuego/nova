import fs from 'fs';
import path from 'path';

async function findUnmapped() {
    const imagesDir = path.join(process.cwd(), 'public', 'productimages', '2x2-ceiling-tiles');
    const jsonFilePath = path.join(process.cwd(), 'src', 'data', 'categories', '2x2-ceiling-tiles.json');

    const allDiskImages = new Set();
    const folders = fs.readdirSync(imagesDir).filter(f => fs.statSync(path.join(imagesDir, f)).isDirectory());
    for (const f of folders) {
        const files = fs.readdirSync(path.join(imagesDir, f)).filter(file => file.endsWith('.webp') || file.endsWith('.jpg') || file.endsWith('.png'));
        for (const file of files) {
            allDiskImages.add(`/productimages/2x2-ceiling-tiles/${f}/${file}`);
        }
    }

    const allJsonImages = new Set();
    const data = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
    for (const item of data) {
        for (const v of item.variants) {
            for (const img of v.images) {
                allJsonImages.add(img);
            }
        }
    }

    const unmapped = [...allDiskImages].filter(x => !allJsonImages.has(x));
    console.log("Unmapped images:");
    console.log(unmapped);
}

findUnmapped().catch(console.error);
