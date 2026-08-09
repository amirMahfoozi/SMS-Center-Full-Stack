import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';


@Component({
  selector: '.app-job.container-xxl.flex-grow-1.p-0',
  templateUrl: './job.component.html',
  styleUrls: ['./job.component.css']
})
export class JobComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SystemJobs';
  }

  public pageConfig: PageConfig;
}
