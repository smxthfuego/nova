import { writeFile } from 'fs/promises';
import { readFileSync } from 'fs';
import * as xlsx from 'xlsx';

async function parseExcel() {
  const filePath = 'public/2x2 ceiling tiles.xlsx';
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(sheet);
    
    console.log(`Total rows parsed: ${data.length}`);
    if (data.length > 0) {
      console.log('Columns:', Object.keys(data[0]));
      // Save first 3 rows as sample
      await writeFile('temp_sample.json', JSON.stringify(data.slice(0, 3), null, 2));
      console.log('Saved temp_sample.json');
    }
  } catch (error) {
    console.error('Error reading Excel file:', error);
  }
}

parseExcel();
