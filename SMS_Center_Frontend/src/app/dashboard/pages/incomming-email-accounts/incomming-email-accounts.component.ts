import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-incomming-email-accounts.container-xxl.flex-grow-1.p-0',
  templateUrl: './incomming-email-accounts.component.html',
  styleUrls: ['./incomming-email-accounts.component.css']
})

export class IncommingEmailAccountsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='IncommingEmailAccounts';
  }

  public pageConfig: PageConfig;
}
