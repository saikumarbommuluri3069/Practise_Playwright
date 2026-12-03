
import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

export function readCSVFile<T>(fileName: string): T[] {

    const filePath = path.join(
        process.cwd(),
        'testData',
        fileName
    );

    console.log('CSV file path:', filePath);

    const fileContent = fs.readFileSync(filePath, 'utf-8');

    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    });

    return records as T[];
}

//changed accroding to the new version of csv-parse/sync package, the parse function is now imported from 'csv-parse/sync' instead of 'csv-parse'.