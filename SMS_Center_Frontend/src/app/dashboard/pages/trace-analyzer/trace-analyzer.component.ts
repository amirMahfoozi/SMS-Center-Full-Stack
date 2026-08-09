import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-trace-analyzer.container-xxl.flex-grow-1.p-0',
  templateUrl: './trace-analyzer.component.html',
  styleUrls: ['./trace-analyzer.component.css']
})

export class TraceAnalyzerComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='TraceAnalyzer';
  }

  public pageConfig: PageConfig;
}
