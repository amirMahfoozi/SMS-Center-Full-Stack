import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-edr.container-xxl.flex-grow-1.p-0',
  templateUrl: './edr.component.html',
  styleUrls: ['./edr.component.css']
})

export class EDRComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Edr';
  }

  public pageConfig: PageConfig;
}
