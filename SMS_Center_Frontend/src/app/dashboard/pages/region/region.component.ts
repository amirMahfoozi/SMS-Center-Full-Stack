import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-region.container-xxl.flex-grow-1.p-0',
  templateUrl: './region.component.html',
  styleUrls: ['./region.component.css']
})

export class RegionComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Region';
  }

  public pageConfig: PageConfig;
}
