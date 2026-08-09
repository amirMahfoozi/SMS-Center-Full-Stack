import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-smspoi.container-xxl.flex-grow-1.p-0',
  templateUrl: './smspoi.component.html',
  styleUrls: ['./smspoi.component.css']
})

export class SMSPOIComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsPoi';
  }

  public pageConfig: PageConfig;
}
