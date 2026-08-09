import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-product-type.container-xxl.flex-grow-1.p-0',
  templateUrl: './product-type.component.html',
  styleUrls: ['./product-type.component.css']
})

export class ProductTypeComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='ProductType';
  }

  public pageConfig: PageConfig;
}