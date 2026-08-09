import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: 'app-sms-log.container-xxl.flex-grow-1.p-0',
  templateUrl: './sms-log.component.html',
  styleUrls: ['./sms-log.component.css']
})
export class SmsLogComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.tableButton.tableTopAction = [
      { name: 'مشاهده وضعیت', url: '/sendbox', icon: 'bx bx-show-alt', isApi: false },
    ];

    this.pageConfig.url = 'SmsReq';

    this.hideColumn=[];

    this.hideColumn.push(`campaignId`);
    this.hideColumn.push(`groupId`);
    this.hideColumn.push(`contactId`);
    this.hideColumn.push(`messageTemplateId`);
    this.hideColumn.push(`productId`);
    this.hideColumn.push(`smsPoiId`);
  }

  public pageConfig: PageConfig;

  public hideColumn:string[];
}
