import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-out-box.container-xxl.flex-grow-1.p-0',
  templateUrl: './out-box.component.html',
  styleUrls: ['./out-box.component.css']
})

export class OutBoxComponent {
  public constructor() {
    this.pageConfig = new PageConfig();
    this.pageConfig.url='Sms';
  }

  public pageConfig: PageConfig;
}
