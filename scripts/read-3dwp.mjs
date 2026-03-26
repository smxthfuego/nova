import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

const wb = XLSX.readFile('public/3dwallpanel.xlsx');
console.log('Sheet names:', wb.SheetNames);
const ws = wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
const filtered = data.filter(row => row.some(cell => cell !== '' && cell !== null && cell !== undefined));

let output = '';
filtered.forEach((row, i) => {
  output += `Row ${i}: ${JSON.stringify(row)}\n`;
});
output += `\nTotal non-empty rows: ${filtered.length}\n`;

const outPath = path.join(process.cwd(), 'scripts', '3dwp-data.txt');
fs.writeFileSync(outPath, output);
console.log('Written to', outPath, ', total rows:', filtered.length);
