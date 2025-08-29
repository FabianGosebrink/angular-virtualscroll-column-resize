import { Component } from '@angular/core';
import { VirtualTableComponent } from './virtual-table/virtual-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VirtualTableComponent],
  template: `
    <div class="container">
      <h1>CDK Virtual Scroll + Resizable Columns</h1>
      <app-virtual-table></app-virtual-table>
    </div>
  `
})
export class AppComponent {}
