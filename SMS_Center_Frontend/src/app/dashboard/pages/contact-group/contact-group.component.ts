import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-contact-group.container-xxl.flex-grow-1.p-0',
  templateUrl: './contact-group.component.html',
  styleUrls: ['./contact-group.component.css']
})
export class ContactGroupComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'ContactGroup';
  }

  public pageConfig: PageConfig;
}
