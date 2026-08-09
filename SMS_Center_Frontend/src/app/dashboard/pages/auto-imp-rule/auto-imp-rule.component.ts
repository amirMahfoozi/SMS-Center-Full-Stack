import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-auto-imp-rule.container-xxl.flex-grow-1.p-0',
  templateUrl: './auto-imp-rule.component.html',
  styleUrls: ['./auto-imp-rule.component.css']
})

export class AutoImpRuleComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='AutoImpRule';
  }

  public pageConfig: PageConfig;
}
