
import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

export function readCSVFile<T>(fileName: string): T[] {

    const filePath = path.resolve(
        process.cwd(),
        'testData',
        fileName
    );

    console.log('CSV file path:', filePath);

    if (!fs.existsSync(filePath)) {
        throw new Error(
            `CSV file not found: ${filePath}. ` +
            `Check that the file exists in the testdata folder ` +
            `and is committed to GitHub.`
        );
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');

    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    });

    return records as T[];
}
