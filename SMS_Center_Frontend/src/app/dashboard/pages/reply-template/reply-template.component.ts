import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-reply-template.container-xxl.flex-grow-1.p-0',
  templateUrl: './reply-template.component.html',
  styleUrls: ['./reply-template.component.css']
})

export class ReplyTemplateComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ReplyTemplate';
  }

  public pageConfig: PageConfig;

}
