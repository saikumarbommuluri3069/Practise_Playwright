import  {parse} from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

export function readCSVFile<T>(fileName:string):T[]
{

    const filePath = path.join(
        process.cwd(),
        'testdata',
        fileName
    );

    const fileContent = fs.readFileSync(filePath, 'utf-8');

    const records = parse
    (fileContent, {


        columns: true,

        skip_empty_lines: true,
        trim: true,
    });

    return records as T[];
}