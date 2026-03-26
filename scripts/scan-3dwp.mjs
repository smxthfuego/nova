import fs from 'fs';
import path from 'path';
const base = path.join(process.cwd(), 'public/productimages/3d wall panels');
const dirs = fs.readdirSync(base).filter(d=>fs.statSync(path.join(base,d)).isDirectory());
let output = '';
dirs.forEach(d=>{
    const files=fs.readdirSync(path.join(base,d)).filter(f=>f.endsWith('.webp'));
    files.forEach(f=>{
        const cp=f.replace(/\.webp$/i,'').replace(/^\d+\s*/,'').trim().replace(/\s*(mirror|mockup|new|@300x-100|gold mirror)/gi,'').trim();
        output += `${d}|${f}|${cp}\n`;
    });
});
fs.writeFileSync(path.join(process.cwd(), 'scripts/3dwp-files.txt'), output);
console.log('Done');
