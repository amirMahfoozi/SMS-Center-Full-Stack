import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-partner-portal-setting.container-xxl.flex-grow-1.p-0',
  templateUrl: './partner-portal-setting.component.html',
  styleUrls: ['./partner-portal-setting.component.css']
})
export class PartnerPortalSettingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='PartnerPortalSettings';
  }

  public pageConfig: PageConfig;
}
