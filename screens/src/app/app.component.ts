import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExcelComponent } from './excel/excel.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ExcelComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-angular-app';
}
