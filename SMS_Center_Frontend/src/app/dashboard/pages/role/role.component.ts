import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-role.container-xxl.flex-grow-1.p-0',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.css']
})

export class RoleComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Rolestore';
  }

  public pageConfig: PageConfig;
}
