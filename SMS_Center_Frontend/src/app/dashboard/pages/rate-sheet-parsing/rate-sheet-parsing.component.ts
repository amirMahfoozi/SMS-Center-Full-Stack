import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-rate-sheet-parsing.container-xxl.flex-grow-1.p-0',
  templateUrl: './rate-sheet-parsing.component.html',
  styleUrls: ['./rate-sheet-parsing.component.css']
})

export class RateSheetParsingComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='RateSheetParsing';
  }

  public pageConfig: PageConfig;
}
