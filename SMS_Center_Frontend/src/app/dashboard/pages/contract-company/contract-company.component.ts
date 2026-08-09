import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-contract-company.container-xxl.flex-grow-1.p-0',
  templateUrl: './contract-company.component.html',
  styleUrls: ['./contract-company.component.css']
})
export class ContractCompanyComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ContractCompany';
  }

  public pageConfig: PageConfig;
}
