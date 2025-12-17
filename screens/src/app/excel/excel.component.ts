import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExcelService } from '../excel.service';

@Component({
  selector: 'app-excel',
  templateUrl: './excel.component.html',
  styleUrl: './excel.component.css',
  imports: [CommonModule],
})
export class ExcelComponent {
  data = [
    { Name: 'John Doe', Age: 30, City: 'New York' },
    { Name: 'Jane Smith', Age: 25, City: 'San Francisco' },
  ];
  
  selectedFile: File | null = null;
  importedData: any[] = [];
  importedHeaders: string[] = [];
  errorMessage: string | null = null;
  isLoading = false;
  
  constructor(private excelService: ExcelService) {}
  
  exportToExcel(): void {
    this.excelService.generateExcel(this.data, 'user_data');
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
    this.importedHeaders = [];
    this.selectedFile = null;
    this.errorMessage = null;
  }
}