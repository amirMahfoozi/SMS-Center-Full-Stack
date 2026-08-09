import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-charge-detail.container-xxl.flex-grow-1.p-0',
  templateUrl: './charge-detail.component.html',
  styleUrls: ['./charge-detail.component.css']
})

export class ChargeDetailComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ChargeDetail';
  }

  public pageConfig: PageConfig;
}
