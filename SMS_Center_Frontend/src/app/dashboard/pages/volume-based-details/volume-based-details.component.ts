import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-volume-based-details.container-xxl.flex-grow-1.p-0',
  templateUrl: './volume-based-details.component.html',
  styleUrls: ['./volume-based-details.component.css']
})

export class VolumeBasedDetailsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsVolumeBasedDeals';
  }

  public pageConfig: PageConfig;
}
