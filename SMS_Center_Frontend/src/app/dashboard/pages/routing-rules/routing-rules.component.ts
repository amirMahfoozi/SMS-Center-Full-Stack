import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-routing-rules.container-xxl.flex-grow-1.p-0',
  templateUrl: './routing-rules.component.html',
  styleUrls: ['./routing-rules.component.css']
})

export class RoutingRulesComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RoutingRules';
  }

  public pageConfig: PageConfig;
}
