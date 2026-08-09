import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-invoice-mapping.container-xxl.flex-grow-1.p-0',
  templateUrl: './invoice-mapping.component.html',
  styleUrls: ['./invoice-mapping.component.css']
})

export class InvoiceMappingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='InvoiceMapping';
  }

  public pageConfig: PageConfig;
}
