import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-bank-accounts.container-xxl.flex-grow-1.p-0',
  templateUrl: './bank-accounts.component.html',
  styleUrls: ['./bank-accounts.component.css']
})

export class BankAccountsComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='BankAccounts';
  }

  public pageConfig: PageConfig;
}
