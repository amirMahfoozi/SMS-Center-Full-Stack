import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-system-setting.container-xxl.flex-grow-1.p-0',
  templateUrl: './system-setting.component.html',
  styleUrls: ['./system-setting.component.css']
})

export class SystemSettingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SystemSetting';
  }

  public pageConfig: PageConfig;
}
