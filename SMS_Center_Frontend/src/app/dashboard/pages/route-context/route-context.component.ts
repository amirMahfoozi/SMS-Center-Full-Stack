import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-route-context.container-xxl.flex-grow-1.p-0',
  templateUrl: './route-context.component.html',
  styleUrls: ['./route-context.component.css']
})

export class RouteContextComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RouteContext';
  }

  public pageConfig: PageConfig;
}
