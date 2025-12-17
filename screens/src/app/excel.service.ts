import { Injectable } from '@angular/core';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
/**
 * Pacakge file-saver (https://github.com/eligrey/FileSaver.js) is used to save files on the client-side.
 * Since it is a JavaScript library, you need to install its type definitions separately using file
 * 
 *       screens/types/file-saver/index.d.ts
 * 
 * and (after having created the file) executing the comand 
 * 
 *       npm install --save-dev @types/file-saver
 * 
 * The file screens/types/file-saver/index.d.ts should contain only (?) the following line "declare module 'file-saver';"
 */
@Injectable({
  providedIn: 'root',
})
export class ExcelService {

  constructor() { }
  
  generateExcel(data: any[], fileName: string): void {
    // The generateExcel method in your ExcelService takes an array of objects (data) and 
    // a string (fileName), and generates an Excel (.xlsx) file from that data, which is 
    // then automatically downloaded to the user's browser.
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet 1');
    // Add headers
    const headers = Object.keys(data[0]);
    const headerRow = worksheet.addRow(headers);
    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
    });
    // Add data
    data.forEach((item) => {
      const row: any[] = [];
      headers.forEach((header) => {
        row.push(item[header]);
      });
      worksheet.addRow(row);
    });
    // Save the workbook to a blob
    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      saveAs(blob, `${fileName}.xlsx`);
    });
  } // generateExcel

}