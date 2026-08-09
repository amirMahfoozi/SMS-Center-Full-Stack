import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-test-system.container-xxl.flex-grow-1.p-0',
  templateUrl: './test-system.component.html',
  styleUrls: ['./test-system.component.css']
})

export class TestSystemComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsTestSystem';
  }

  public pageConfig: PageConfig;
}
