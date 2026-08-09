import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';

@Component({
  selector: '.app-sms-translation-rule.container-xxl.flex-grow-1.p-0',
  templateUrl: './sms-translation-rule.component.html',
  styleUrls: ['./sms-translation-rule.component.css']
})

export class SmsTranslationRuleComponent {
  public constructor() {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='SmsTranslationRule';
  }

  public pageConfig: PageConfig;
}
