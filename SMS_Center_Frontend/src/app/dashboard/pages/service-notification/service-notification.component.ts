import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-service-notification.container-xxl.flex-grow-1.p-0',
  templateUrl: './service-notification.component.html',
  styleUrls: ['./service-notification.component.css']
})

export class ServiceNotificationComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ServiceNotifications';
  }

  public pageConfig: PageConfig;
}
