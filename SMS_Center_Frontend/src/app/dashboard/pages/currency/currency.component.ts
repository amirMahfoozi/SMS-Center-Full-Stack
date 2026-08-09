import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-currency.container-xxl.flex-grow-1.p-0',
  templateUrl: './currency.component.html',
  styleUrls: ['./currency.component.css']
})

export class CurrencyComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='CurrencyUnit';
  }

  public pageConfig: PageConfig;
}
