import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-recurring-fee.container-xxl.flex-grow-1.p-0',
  templateUrl: './recurring-fee.component.html',
  styleUrls: ['./recurring-fee.component.css']
})
export class RecurringFeeComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RecurringFee';
  }

  public pageConfig: PageConfig;
}