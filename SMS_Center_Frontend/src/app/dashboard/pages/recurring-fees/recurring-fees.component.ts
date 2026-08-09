import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-recurring-fees.container-xxl.flex-grow-1.p-0',
  templateUrl: './recurring-fees.component.html',
  styleUrls: ['./recurring-fees.component.css']
})

export class RecurringFeesComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RecurringFees';
  }

  public pageConfig: PageConfig;
}
