import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-template-email.container-xxl.flex-grow-1.p-0',
  templateUrl: './template-email.component.html',
  styleUrls: ['./template-email.component.css']
})

export class TemplateEmailComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='TemplateEmail';
  }

  public pageConfig: PageConfig;
}
