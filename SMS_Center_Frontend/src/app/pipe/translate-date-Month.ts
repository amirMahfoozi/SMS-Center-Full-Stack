import { Pipe, PipeTransform } from '@angular/core';
import { PersianCalendarNewService } from '../services/persian-calendar-new-service';
import { TranslateService } from '@ngx-translate/core';

@Pipe({
  name: 'translateDateMonth'
})

export class TranslateDateMonthPipe implements PipeTransform {

  constructor(
    private dateService: PersianCalendarNewService
    , private translate: TranslateService
  ) {

  }

  transform(data: any, ...args): any {
    if (this.translate.currentLang == 'fa') {
      return this.dateService.convertToLocalDate(data);
    }
    return data;
  }

}
