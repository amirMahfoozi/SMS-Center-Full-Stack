import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
@Component({
  selector: '.app-payment-mapping.container-xxl.flex-grow-1.p-0',
  templateUrl: './payment-mapping.component.html',
  styleUrls: ['./payment-mapping.component.css']
})
export class PaymentMappingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='PaymentMapping';
  }

  public pageConfig: PageConfig;

}
