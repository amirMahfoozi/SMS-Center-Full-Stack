import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-short-code.container-xxl.flex-grow-1.p-0',
  templateUrl: './short-code.component.html',
  styleUrls: ['./short-code.component.css']
})

export class ShortCodeComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ShortCode';
  }

  public pageConfig: PageConfig;
}
