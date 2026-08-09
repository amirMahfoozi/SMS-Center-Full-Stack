import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-contact.container-xxl.flex-grow-1.p-0',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'Contact';
  }

  public pageConfig: PageConfig;
}
