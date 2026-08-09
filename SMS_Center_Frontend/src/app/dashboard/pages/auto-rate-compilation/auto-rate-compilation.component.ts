import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-auto-rate-compilation.container-xxl.flex-grow-1.p-0',
  templateUrl: './auto-rate-compilation.component.html',
  styleUrls: ['./auto-rate-compilation.component.css']
})
export class AutoRateCompilationComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='AutoRateImport';
  }

  public pageConfig: PageConfig;
}
