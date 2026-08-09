import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-rate-notification-period.container-xxl.flex-grow-1.p-0',
  templateUrl: './rate-notification-period.component.html',
  styleUrls: ['./rate-notification-period.component.css']
})

export class RateNotificationPeriodComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RateNotificationPeriod';
  }

  public pageConfig: PageConfig;
}
