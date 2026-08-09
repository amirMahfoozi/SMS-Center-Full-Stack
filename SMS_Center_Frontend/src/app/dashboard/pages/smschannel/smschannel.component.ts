import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-smschannel.container-xxl.flex-grow-1.p-0',
  templateUrl: './smschannel.component.html',
  styleUrls: ['./smschannel.component.css']
})

export class SMSChannelComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsChannel';
  }

  public pageConfig: PageConfig;
}
