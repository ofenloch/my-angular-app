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
  
  /**
   * Reads an uploaded Excel file and extracts data
   * @param file - The Excel file to read
   * @returns Promise resolving to array of row objects
   */
  readExcel(file: File): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          // Convert ArrayBuffer to Uint8Array for ExcelJS compatibility
          const uint8Array = new Uint8Array(arrayBuffer);
          const workbook = new ExcelJS.Workbook();
          await workbook.xlsx.load(uint8Array as any);
          
          const worksheet = workbook.worksheets[0];
          if (!worksheet) {
            reject(new Error('No worksheet found in file'));
            return;
          }
          
          const data: any[] = [];
          
          worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return;
            
            const rowData: any = {};
            row.eachCell((cell, colNumber) => {
              const headerCell = worksheet.getCell(1, colNumber);
              const headerValue = String(headerCell.value || `Column ${colNumber}`);
              rowData[headerValue] = cell.value;
            });
            data.push(rowData);
          });
          
          resolve(data);
        } catch (error) {
          reject(new Error(`Failed to parse Excel file: ${error}`));
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsArrayBuffer(file);
    });
  }
  
  /**
   * Generates an Excel file from the provided data array
   * @param data - Array of objects to export
   * @param fileName - Name of the output file (without extension)
   * @returns true if file was generated, false if no data to export
   */
  generateExcel(data: any[], fileName: string): boolean {
    if (!data || data.length === 0) {
      return false; // No data to export
    }
    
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
    
    return true;
  } // generateExcel

}