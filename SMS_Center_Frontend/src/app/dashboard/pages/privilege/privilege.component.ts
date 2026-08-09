import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
@Component({
  selector: '.app-privilege.container-xxl.flex-grow-1.p-0',
  templateUrl: './privilege.component.html',
  styleUrls: ['./privilege.component.css']
})
export class PrivilegeComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Privilegestore';
  }

  public pageConfig: PageConfig;
}