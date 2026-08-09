import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-number-segment.container-xxl.flex-grow-1.p-0',
  templateUrl: './number-segment.component.html',
  styleUrls: ['./number-segment.component.css']
})

export class NumberSegmentComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='NumberSegment';
  }

  public pageConfig: PageConfig;
}
