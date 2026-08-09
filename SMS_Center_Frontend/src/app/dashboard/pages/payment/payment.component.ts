import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-payment.container-xxl.flex-grow-1.p-0',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Payments';
  }

  public pageConfig: PageConfig;
}
