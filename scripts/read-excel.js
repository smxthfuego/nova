const XLSX = require('xlsx');
const wb = XLSX.readFile('public/20x40inch self adhesive.xlsx');
console.log('Sheet names:', wb.SheetNames);
const ws = wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_csv(ws);
console.log(data);
