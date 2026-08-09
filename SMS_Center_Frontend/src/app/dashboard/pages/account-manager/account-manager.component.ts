import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-account-manager.container-xxl.flex-grow-1.p-0',
  templateUrl: './account-manager.component.html',
  styleUrls: ['./account-manager.component.css']
})

export class AccountManagerComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='AccountManagerMapping';
  }

  public pageConfig: PageConfig;
}