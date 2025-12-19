import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ExcelComponent } from './excel/excel.component';
import { SettingsComponent } from './settings/settings.component';
import { HomeComponent } from './home/home.component';

@Component({
  selector: 'app-root',
  imports: [MatTabsModule, ExcelComponent, SettingsComponent, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-angular-app';
}
