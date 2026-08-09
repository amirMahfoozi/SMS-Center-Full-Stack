import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: 'app-invoice-show',
  templateUrl: './invoice-show.component.html',
  styleUrls: ['./invoice-show.component.css']
})
export class InvoiceShowComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Invoice';
  }

  public pageConfig: PageConfig;
}
