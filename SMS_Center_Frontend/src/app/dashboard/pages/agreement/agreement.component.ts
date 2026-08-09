import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-agreement.container-xxl.flex-grow-1.p-0',
  templateUrl: './agreement.component.html',
  styleUrls: ['./agreement.component.css']
})
export class AgreementComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Agreement';
  }

  public pageConfig: PageConfig;
}
