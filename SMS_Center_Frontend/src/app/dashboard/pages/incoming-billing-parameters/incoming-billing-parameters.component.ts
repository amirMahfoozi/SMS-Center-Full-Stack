import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-incoming-billing-parameters.container-xxl.flex-grow-1.p-0',
  templateUrl: './incoming-billing-parameters.component.html',
  styleUrls: ['./incoming-billing-parameters.component.css']
})

export class IncomingBillingParametersComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='IncomingBillingParameters';
  }

  public pageConfig: PageConfig;
}
