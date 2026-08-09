import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-email-rule.container-xxl.flex-grow-1.p-0',
  templateUrl: './email-rule.component.html',
  styleUrls: ['./email-rule.component.css']
})
export class EmailRuleComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='EmailRule';
  }

  public pageConfig: PageConfig;
}
