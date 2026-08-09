import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-sms-pack.container-xxl.flex-grow-1.p-0',
  templateUrl: './sms-pack.component.html',
  styleUrls: ['./sms-pack.component.css']
})

export class SmsPackComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsPackEntity';
  }

  public pageConfig: PageConfig;
}
