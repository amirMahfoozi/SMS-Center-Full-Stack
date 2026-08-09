import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-http-transmitter-config.container-xxl.flex-grow-1.p-0',
  templateUrl: './http-transmitter-config.component.html',
  styleUrls: ['./http-transmitter-config.component.css']
})

export class HttpTransmitterConfigComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='HttpTransmitterConfig';
  }

  public pageConfig: PageConfig;

}
