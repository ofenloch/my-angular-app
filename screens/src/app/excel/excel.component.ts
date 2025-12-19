import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ExcelService } from '../excel.service';

@Component({
  selector: 'app-excel',
  templateUrl: './excel.component.html',
  styleUrl: './excel.component.css',
  imports: [CommonModule, FormsModule],
})
export class ExcelComponent {
  data = [
    { Name: 'John Doe', Age: 30, City: 'New York' },
    { Name: 'Jane Smith', Age: 25, City: 'San Francisco' },
  ];
  
  selectedFile: File | null = null;
  importedData: any[] = [];
  editedData: any[] = [];
  importedHeaders: string[] = [];
  errorMessage: string | null = null;
  isLoading = false;
  editMode = false;
  editedCells: Set<string> = new Set();
  
  constructor(private excelService: ExcelService, private http: HttpClient) {}
  
  exportToExcel(): void {
    if (this.data === null || this.data.length === 0) {
      alert('No data available to export.');
      return;
    }
    const success = this.excelService.generateExcel(this.data, 'user_data');
    if (!success) {
      alert('Error exporting data to Excel.');
    }
  }
  
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] || null;
    this.errorMessage = null;
  }
  
  async importFromExcel(): Promise<void> {
    if (!this.selectedFile) return;
    
    this.isLoading = true;
    this.errorMessage = null;
    
    try {
      this.importedData = await this.excelService.readExcel(this.selectedFile);
      this.importedHeaders = this.importedData.length > 0 
        ? Object.keys(this.importedData[0]) 
        : [];
      this.editMode = false;
      this.editedCells.clear();
    } catch (error) {
      this.errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to import file';
      this.importedData = [];
      this.importedHeaders = [];
    } finally {
      this.isLoading = false;
    }
  }
  
  clearImportedData(): void {
    this.importedData = [];
    this.editedData = [];
    this.importedHeaders = [];
    this.selectedFile = null;
    this.errorMessage = null;
    this.editMode = false;
    this.editedCells.clear();
  }
  
  /**
   * Load XLSX file from assets folder
   */
  async loadFromAssets(URI: string): Promise<void> {
    this.isLoading = true;
    this.errorMessage = null;
    console.log('Loading file from assets: ' + URI);
    try {
      const blob = await this.http.get(URI, { responseType: 'blob' }).toPromise();
      
      if (!blob) {
        throw new Error('File not found: ' + URI);
      }
      
      const arrayBuffer = await blob.arrayBuffer();
      const file = new File([arrayBuffer], 'template_employees.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      this.importedData = await this.excelService.readExcel(file);
      this.importedHeaders = this.importedData.length > 0 
        ? Object.keys(this.importedData[0]) 
        : [];
      this.selectedFile = file;
      this.editMode = false;
      this.editedCells.clear();
    } catch (error) {
      this.errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to load template file';
      this.importedData = [];
      this.importedHeaders = [];
    } finally {
      this.isLoading = false;
    }
  }
  
  /**
   * Enable edit mode - create a copy of data for editing
   */
  enableEdit(): void {
    this.editedData = JSON.parse(JSON.stringify(this.importedData));
    this.editMode = true;
    this.editedCells.clear();
  }
  
  /**
   * Cancel edit mode - discard changes and return to view mode
   */
  cancelEdit(): void {
    this.editMode = false;
    this.editedData = [];
    this.editedCells.clear();
  }
  
  /**
   * Save edits - apply changes to imported data and return to view mode
   */
  saveEdit(): void {
    this.importedData = JSON.parse(JSON.stringify(this.editedData));
    this.editMode = false;
    this.editedCells.clear();
  }
  
  /**
   * Track cell value changes in edit mode
   */
  onCellChange(rowIndex: number, header: string, value: any): void {
    const cellKey = `${rowIndex}-${header}`;
    if (value !== this.importedData[rowIndex]?.[header]) {
      this.editedCells.add(cellKey);
    } else {
      this.editedCells.delete(cellKey);
    }
  }
  
  /**
   * Check if a cell has been edited
   */
  isCellEdited(rowIndex: number, header: string): boolean {
    return this.editedCells.has(`${rowIndex}-${header}`);
  }
  
  /**
   * Export edited data to Excel
   */
  exportEditedData(): void {
    const dataToExport = this.editMode ? this.editedData : this.importedData;
    const success = this.excelService.generateExcel(dataToExport, 'edited_data');
    if (!success) {
      alert('No data available to export.');
    }
  }
}