import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-country.container-xxl.flex-grow-1.p-0',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css']
})
export class CountryComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Country';
  }

  public pageConfig: PageConfig;
}
