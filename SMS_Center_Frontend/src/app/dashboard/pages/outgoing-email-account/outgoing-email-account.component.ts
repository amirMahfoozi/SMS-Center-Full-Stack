import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-outgoing-email-account.container-xxl.flex-grow-1.p-0',
  templateUrl: './outgoing-email-account.component.html',
  styleUrls: ['./outgoing-email-account.component.css']
})
export class OutgoingEmailAccountComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='OutgoingEmailAccounts';
  }

  public pageConfig: PageConfig;
}
