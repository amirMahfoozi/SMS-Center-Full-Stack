import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-text-template.container-xxl.flex-grow-1.p-0',
  templateUrl: './text-template.component.html',
  styleUrls: ['./text-template.component.css']
})

export class TextTemplateComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='TextTemplate';
  }

  public pageConfig: PageConfig;
}
