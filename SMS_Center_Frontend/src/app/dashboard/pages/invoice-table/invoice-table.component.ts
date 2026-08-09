import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-invoice-table.container-xxl.flex-grow-1.p-0',
  templateUrl: './invoice-table.component.html',
  styleUrls: ['./invoice-table.component.css']
})

export class InvoiceTableComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Invoice';
  }

  public pageConfig: PageConfig;
}
