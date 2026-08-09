import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-unit.container-xxl.flex-grow-1.p-0',
  templateUrl: './unit.component.html',
  styleUrls: ['./unit.component.css']
})

export class UnitComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Units';
  }

  public pageConfig: PageConfig;
}
