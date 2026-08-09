import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-financial-settings.container-xxl.flex-grow-1.p-0',
  templateUrl: './financial-settings.component.html',
  styleUrls: ['./financial-settings.component.css']
})
export class FinancialSettingsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='FinancialSettings';
  }

  public pageConfig: PageConfig;
}
