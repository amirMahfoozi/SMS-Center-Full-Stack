import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-legal-info.container-xxl.flex-grow-1.p-0',
  templateUrl: './legal-info.component.html',
  styleUrls: ['./legal-info.component.css']
})

export class LegalInfoComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='LegalInfo';
  }

  public pageConfig: PageConfig;
}
