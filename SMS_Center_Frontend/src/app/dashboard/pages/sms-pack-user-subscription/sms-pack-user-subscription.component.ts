import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-sms-pack-user-subscription.container-xxl.flex-grow-1.p-0',
  templateUrl: './sms-pack-user-subscription.component.html',
  styleUrls: ['./sms-pack-user-subscription.component.css']
})

export class SmsPackUserSubscriptionComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsPackUserSubscription';
  }

  public pageConfig: PageConfig;
}
