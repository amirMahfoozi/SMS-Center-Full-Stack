import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-sms-rates-settings.container-xxl.flex-grow-1.p-0',
  templateUrl: './sms-rates-settings.component.html',
  styleUrls: ['./sms-rates-settings.component.css']
})

export class SmsRatesSettingsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsRatesSettings';
  }

  public pageConfig: PageConfig;
}
