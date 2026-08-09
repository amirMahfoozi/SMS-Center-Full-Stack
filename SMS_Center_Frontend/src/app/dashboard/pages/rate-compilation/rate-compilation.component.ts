import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-rate-compilation.container-xxl.flex-grow-1.p-0',
  templateUrl: './rate-compilation.component.html',
  styleUrls: ['./rate-compilation.component.css']
})
export class RateCompilationComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RateCompilation';
  }

  public pageConfig: PageConfig;
}