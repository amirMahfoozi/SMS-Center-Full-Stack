import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-invoices-extention.container-xxl.flex-grow-1.p-0',
  templateUrl: './invoices-extention.component.html',
  styleUrls: ['./invoices-extention.component.css']
})

export class InvoicesExtentionComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='InvoicesExtention';
  }

  public pageConfig: PageConfig;
}
