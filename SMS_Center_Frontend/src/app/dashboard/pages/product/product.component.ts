import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-product.container-xxl.flex-grow-1.p-0',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})

export class ProductComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Product';
  }

  public pageConfig: PageConfig;
}