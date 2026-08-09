import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-message-limits.container-xxl.flex-grow-1.p-0',
  templateUrl: './message-limits.component.html',
  styleUrls: ['./message-limits.component.css']
})

export class MessageLimitsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='MessageLimits';
  }

  public pageConfig: PageConfig;
}
