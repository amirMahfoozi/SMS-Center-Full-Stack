import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-routing-feature.container-xxl.flex-grow-1.p-0',
  templateUrl: './routing-feature.component.html',
  styleUrls: ['./routing-feature.component.css']
})

export class RoutingFeatureComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='FormulaRoutingFormulaTemplate';
  }

  public pageConfig: PageConfig;
}
