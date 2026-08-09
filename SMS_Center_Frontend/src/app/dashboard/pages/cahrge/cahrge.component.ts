import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-cahrge.container-xxl.flex-grow-1.container-p',
  templateUrl: './cahrge.component.html',
  styleUrls: ['./cahrge.component.css']
})
export class CahrgeComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Charges';
  }

  public pageConfig: PageConfig;
}
