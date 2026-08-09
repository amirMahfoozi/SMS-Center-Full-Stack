import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-smsanalytics-setting.container-xxl.flex-grow-1.p-0',
  templateUrl: './smsanalytics-setting.component.html',
  styleUrls: ['./smsanalytics-setting.component.css']
})

export class SMSAnalyticsSettingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsPackUserSubscription';
  }

  public pageConfig: PageConfig;
}