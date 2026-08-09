// **************************************************
import { Injectable } from '@angular/core';
import { DateModel, DatePickerDayModel, DatePickerModel, DateTranslateModel, DayModel, DayWeekModel, MonthModel } from '../models/Date-model';
import { PersianCalendarService } from './persian-calendar-service';
import * as Setting from '../../assets/settings.json';
import { TranslateService } from '@ngx-translate/core';
import { LoggerService } from './logger.service';
// **************************************************

@Injectable({
  providedIn: 'root',
})

export class PersianCalendarNewService {

  public days: DateModel[];

  public setting: any = Setting;

  public dayRegexp = new RegExp(/^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2}) (?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2})$/);

  public monthClassNames: string[] =
    [
      "january",//دی
      "february",//بهمن
      "march",//اسفند

      "april",//فروردین
      "may",//اردیبهشت
      "june",//خرداد

      "july",//تیر
      "august",//مرداد
      "september",//شهریور

      "october",//مهر
      "november",//آبان
      "december",//آذر

    ];

  public constructor(
    private logger: LoggerService
    , private persianCalender: PersianCalendarService,
    private translateService: TranslateService

  ) {

    var jalaali = require('jalaali-js')
    this.days = [];

  }

  public setInitialValue(inputYear?: number) {
    try {
      if (inputYear == null) {
        inputYear = 2023;
      }

      if (this.days.filter(current => current.gregorian!.year == inputYear).length > 0) {
        return;
      }

      var month = 1;
      for (let index = 1; index < 370; index++) {

        if ((index % 31 == 0 && month < 6)
          || (index % 30 == 0 && month > 6)) {
          month++;
        }

        var date = new Date(inputYear, month, index);

        var thisModel = new DateModel();
        thisModel.gregorian = this.setGregorian(date);

        var jalaliModel = this.setJalali(date);
        if (jalaliModel) {

          thisModel.jalali = jalaliModel;

        }

        this.days.push(thisModel);

      }


    } catch (error) {
      
      this.logger.addException(error,true);
    }
  }

  public getMonth(date: Date, language: string, isGregorian: boolean) {
    try {
      if (isGregorian) {
        return this.getGregorian(date, language);
      } else {
        return this.getJalali(date, language);
      }
    } catch (error) {
      
      this.logger.addException(error,true);
      return null;
    }
  }

  public convertToGregorian(year: number, month: number, day: number, hour: number, minute: number, second: number) {
    try {

      var jalaali = require('jalaali-js')
      var gregorian = jalaali.toGregorian(year, month, day);

      return gregorian.gy + "-" + gregorian.gm + "-" + gregorian.gd + " " + hour + ":" + minute + ":" + second;
    } catch (error) {
      
      this.logger.addException(error,true);
      return null;
    }
  }

  public convertToGregorianDate(year: number, monthName: string, day: number) {
    try {

      var month = 1;
      for (let index = 0; index < this.setting.jalaliMonth.length; index++) {
        const element = this.setting.jalaliMonth[index];
        if (element.dayNameFa == monthName) {
          month = index + 1;
          break;
        }
        if (element.dayNameFr == monthName) {
          month = index + 1;
          break;
        }
        if (element.dayNameEn == monthName) {
          month = index + 1;
          break;
        }
      }

      var jalaali = require('jalaali-js')
      var gregorian = jalaali.toGregorian(year, month, day);

      return new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd);
    } catch (error) {
      
      this.logger.addException(error,true);
      return new Date();
    }
  }

  // public convertToJalali(year: number, month: number, day: number, hour: number, minute: number, second: number) {

  //   return new
  //     Date(year, month, day, hour, minute, second)
  //     .toLocaleDateString('fa-Ir');
  // }


  public convertToJalali(date: Date) {

    var jalaliModel = this.setJalali(date);

    return `${jalaliModel.year}/${jalaliModel.month.monthNumber}/${jalaliModel.day.dayNumber} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
  }


  public convertToLocalDate(date: string) {

    if (!this.dayRegexp.test(date)) {
      return date;
    }
    let groups = date.match(this.dayRegexp)?.groups;
    let year: number = Number(groups?.['year']);
    let month: number = Number(groups?.['month']);
    let day: number = Number(groups?.['day']);
    let hour: number = Number(groups?.['hour']);
    let minute: number = Number(groups?.['minute']);
    let second: number = Number(groups?.['second']);
    var jalaali = require('jalaali-js');
    if (this.translateService.currentLang == 'fa') {
      if (jalaali.j2d(year, month, day) > 2495819) {
        // miladi
        return this.convertToJalali(new Date(year, month - 1, day, hour, minute, second));
      }
      return date;
    }
    else {
      return date;
    }
  }

  public setGregorian(date: Date): DateTranslateModel {
    var thisModel = new DateTranslateModel();
    try {
      var thisMonthData = this.setting.gregorianMonth[date.getMonth()];
      if (!thisMonthData) {
        console.log('test');
      }
      thisModel.month.nameFa = thisMonthData.dayNameFa;
      thisModel.month.symbolFa = thisMonthData.symbolFa;

      thisModel.month.nameFr = thisMonthData.dayNameFr;
      thisModel.month.symbolFr = thisMonthData.symbolFr;

      thisModel.month.nameEn = thisMonthData.dayNameEn;
      thisModel.month.symbolEn = thisMonthData.symbolEn;

      thisModel.month.monthNumber = date.getMonth() + 1;

      var dayOnWeek = this.setting.weekDay[date.getDay()];

      if (!dayOnWeek) {
        console.log('test');
      }
      thisModel.day.nameFa = dayOnWeek.dayNameFa;
      thisModel.day.symbolFa = dayOnWeek.symbolFa;
      thisModel.day.nameFr = dayOnWeek.dayNameFr;
      thisModel.day.symbolFr = dayOnWeek.symbolFr;
      thisModel.day.nameEn = dayOnWeek.dayNameEn;
      thisModel.day.symbolEn = dayOnWeek.symbolEn;
      thisModel.day.dayNumber = date.getDate();
      thisModel.year = date.getFullYear();

    } catch (error) {
      
      this.logger.addException(error,true)
    }
    return thisModel;
  }

  public setJalali(date: Date): DateTranslateModel {
    var thisModel = new DateTranslateModel();
    try {

      var jalaliMonth = this.persianCalender.PersianCalendarMonth(date);
      if (jalaliMonth != null) {
        var thisMonth = this.setting.jalaliMonth[jalaliMonth - 1];
        if (!thisMonth) {
          console.log('test');
        }
        thisModel.month.nameFa = thisMonth.dayNameFa;
        thisModel.month.symbolFa = thisMonth.symbolFa;

        thisModel.month.nameFr = thisMonth.dayNameFr;
        thisModel.month.symbolFr = thisMonth.symbolFr;

        thisModel.month.nameEn = thisMonth.dayNameEn;
        thisModel.month.symbolEn = thisMonth.symbolEn;

        thisModel.month.monthNumber = jalaliMonth;
      }

      var dayOnWeek = this.setting.weekDay[date.getDay()];
      if (!dayOnWeek) {
        console.log('test');
      }
      thisModel.day.nameFa = dayOnWeek.dayNameFa;
      thisModel.day.symbolFa = dayOnWeek.symbolFa;
      thisModel.day.nameFr = dayOnWeek.dayNameFr;
      thisModel.day.symbolFr = dayOnWeek.symbolFr;
      thisModel.day.nameEn = dayOnWeek.dayNameEn;
      thisModel.day.symbolEn = dayOnWeek.symbolEn;
      var jalaliDay = this.persianCalender.PersianCalendarDay(date);
      if (jalaliDay) {
        thisModel.day.dayNumber = jalaliDay;
      }

      var jalaliYear = this.persianCalender.PersianCalendarYear(date);

      if (jalaliYear) {
        thisModel.year = jalaliYear;
      }

    } catch (error) {
      
      this.logger.addException(error,true)
    }
    return thisModel;

  }

  private getGregorian(date: Date, language: string) {
    var result = new DatePickerModel();
    try {
      result.className = this.monthClassNames[date.getMonth()];

      this.setGregorian(new Date());
      var startAndEndModel = this.findStartAndEndGregorian(date);
      var resultDays: DatePickerDayModel[] = this.generateDisableBefor(startAndEndModel);

      result.year = date.getFullYear();
      var month = date.getMonth();
      var thisDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        1
      );

      for (let index = 1; index < 38; index++) {

        var convertDay = this.setGregorian(thisDate);

        if (!convertDay?.day?.dayNumber) {
          continue;
        }

        var thisDay = new DatePickerDayModel(convertDay.day.dayNumber, false, false, false);

        var todayForisToday = new Date();
        if (thisDate.getFullYear() == todayForisToday.getFullYear()
          && thisDate.getMonth() == todayForisToday.getMonth()
          && thisDate.getDate() == todayForisToday.getDate()) {
          thisDay.isToday = true;
        }
        var newMonth = thisDate.getMonth();
        if (month == newMonth) {
          thisDay.isActive = true;
        }

        resultDays.push(thisDay);

        thisDate.setDate(thisDate.getDate() + 1);
        if (date.getMonth() != thisDate.getMonth()
          && thisDate.getDay() == 0) {
          break;
        }

      }

      result.days = resultDays;

      switch (language) {
        case 'fa':
          result.month = startAndEndModel.gregorian?.month.nameFa;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolFa);
          result.weekDays.push(this.setting.weekDay[1].symbolFa);
          result.weekDays.push(this.setting.weekDay[2].symbolFa);
          result.weekDays.push(this.setting.weekDay[3].symbolFa);
          result.weekDays.push(this.setting.weekDay[4].symbolFa);
          result.weekDays.push(this.setting.weekDay[5].symbolFa);
          result.weekDays.push(this.setting.weekDay[6].symbolFa);
          break;

        case 'fr':
          result.month = startAndEndModel.gregorian?.month.nameFr;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolFr);
          result.weekDays.push(this.setting.weekDay[1].symbolFr);
          result.weekDays.push(this.setting.weekDay[2].symbolFr);
          result.weekDays.push(this.setting.weekDay[3].symbolFr);
          result.weekDays.push(this.setting.weekDay[4].symbolFr);
          result.weekDays.push(this.setting.weekDay[5].symbolFr);
          result.weekDays.push(this.setting.weekDay[6].symbolFr);
          break;

        default:
          result.month = startAndEndModel.gregorian?.month.nameEn;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolEn);
          result.weekDays.push(this.setting.weekDay[1].symbolEn);
          result.weekDays.push(this.setting.weekDay[2].symbolEn);
          result.weekDays.push(this.setting.weekDay[3].symbolEn);
          result.weekDays.push(this.setting.weekDay[4].symbolEn);
          result.weekDays.push(this.setting.weekDay[5].symbolEn);
          result.weekDays.push(this.setting.weekDay[6].symbolEn);
          break;
      }

      return result;
    } catch (error) {
      
      this.logger.addException(error,true);
      return null;
    }
  }

  private getJalali(date: Date, language: string) {
    var result = new DatePickerModel();
    try {
      var todayForisToday = new Date();
      var todayForisTodayModel = this.setJalali(todayForisToday);

      result.className = this.monthClassNames[date.getMonth()];

      this.setGregorian(new Date());
      var startAndEndModel = this.findStartAndEndJalali(date);
      var resultDays: DatePickerDayModel[] = this.generateDisableBefor(startAndEndModel);

      result.year = startAndEndModel.gregorian?.year;

      var jalaliDay = this.persianCalender.PersianCalendarDay(date);
      if (!jalaliDay
      ) {
        return null;
      }

      var diff = jalaliDay - 1;

      date.setDate(date.getDate() - diff);

      for (let index = 1; index < 38; index++) {

        var convertDay = this.setJalali(date);

        if (!convertDay?.day?.dayNumber) {
          continue;
        }

        var thisDay = new DatePickerDayModel(convertDay.day.dayNumber, false, false, false);

        if (todayForisTodayModel.year == convertDay.year
          && todayForisTodayModel.month.monthNumber == convertDay.month.monthNumber
          && todayForisTodayModel.day.dayNumber == convertDay.day.dayNumber) {
          thisDay.isToday = true;
        }

        if (startAndEndModel.gregorian?.month.monthNumber == convertDay.month.monthNumber) {
          thisDay.isActive = true;
        }

        if (startAndEndModel.gregorian?.month.monthNumber != convertDay.month.monthNumber
          && convertDay.day.nameEn == 'Sunday') {
          break;
        }

        resultDays.push(thisDay);

        date.setDate(date.getDate() + 1);
        //ToDo Break When Finish Week
      }

      result.days = resultDays;

      switch (language) {
        case 'fa':
          result.month = startAndEndModel.gregorian?.month.nameFa;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolFa);
          result.weekDays.push(this.setting.weekDay[1].symbolFa);
          result.weekDays.push(this.setting.weekDay[2].symbolFa);
          result.weekDays.push(this.setting.weekDay[3].symbolFa);
          result.weekDays.push(this.setting.weekDay[4].symbolFa);
          result.weekDays.push(this.setting.weekDay[5].symbolFa);
          result.weekDays.push(this.setting.weekDay[6].symbolFa);
          break;

        case 'fr':
          result.month = startAndEndModel.gregorian?.month.nameFr;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolFr);
          result.weekDays.push(this.setting.weekDay[1].symbolFr);
          result.weekDays.push(this.setting.weekDay[2].symbolFr);
          result.weekDays.push(this.setting.weekDay[3].symbolFr);
          result.weekDays.push(this.setting.weekDay[4].symbolFr);
          result.weekDays.push(this.setting.weekDay[5].symbolFr);
          result.weekDays.push(this.setting.weekDay[6].symbolFr);
          break;

        default:
          result.month = startAndEndModel.gregorian?.month.nameEn;
          result.weekDays = [];
          result.weekDays.push(this.setting.weekDay[0].symbolEn);
          result.weekDays.push(this.setting.weekDay[1].symbolEn);
          result.weekDays.push(this.setting.weekDay[2].symbolEn);
          result.weekDays.push(this.setting.weekDay[3].symbolEn);
          result.weekDays.push(this.setting.weekDay[4].symbolEn);
          result.weekDays.push(this.setting.weekDay[5].symbolEn);
          result.weekDays.push(this.setting.weekDay[6].symbolEn);
          break;
      }

      return result;
    } catch (error) {
      
      this.logger.addException(error,true);
      return null;
    }
  }

  private findStartAndEndGregorian(date: Date): DateModel {
    var resultModel = new DateModel();
    try {
      var year = date.getFullYear();
      var month = date.getMonth();

      var startDate = new Date(year, month, 1);
      resultModel.gregorian = this.setGregorian(startDate);

      var day = 31;
      var endDate = new Date(year, month, day);
      do {

        if (endDate.getMonth() != startDate.getMonth()) {
          day--;
          endDate = new Date(year, month, day);
        } else {
          break;
        }

      } while (true)

      resultModel.jalali = this.setGregorian(endDate);

    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return resultModel;
  }

  private findStartAndEndJalali(date: Date): DateModel {
    var resultModel = new DateModel();
    try {
      var jalaliDay = this.persianCalender.PersianCalendarDay(date);
      var jalaliMonth = this.persianCalender.PersianCalendarMonth(date);

      if (!jalaliDay
        || !jalaliMonth
      ) {
        return resultModel;
      }

      var diff = jalaliDay - 1;

      date.setDate(date.getDate() - diff);
      resultModel.gregorian = this.setJalali(date);
      date.setDate(date.getDate() + diff);

      if (jalaliMonth <= 6) {
        diff = 31 - jalaliDay;
      } else {
        diff = 30 - jalaliDay;
      }
      //todo kabise year
      var day = date.getDate();
      day += diff;
      date.setDate(date.getDate() + diff);
      resultModel.jalali = this.setJalali(date);

    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return resultModel;
  }

  private generateDisableBefor(startAndEndModel: DateModel): DatePickerDayModel[] {
    var result: DatePickerDayModel[] = [];
    try {

      let index = 0;
      for (index = 0; index < 7; index++) {
        const element = this.setting.weekDay[index];
        if (startAndEndModel.gregorian?.day.nameEn == element.dayNameEn) {
          break;
        }
      }

      if (!startAndEndModel.jalali?.year
        || !startAndEndModel.jalali?.month.monthNumber) {
        return result;
      }



      for (let secondIndex = index; secondIndex > 0; secondIndex--) {

        var date = new Date(
          startAndEndModel.jalali?.year,
          startAndEndModel.jalali?.month.monthNumber - 1,
          1);

        date.setDate(date.getDate() - secondIndex);

        var firstDisableDate = this.setGregorian(date);

        if (!firstDisableDate?.day?.dayNumber) {
          continue;
        }
        result.push(new DatePickerDayModel(firstDisableDate.day.dayNumber, false, false, false));
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return result;
  }

  private toGregorian() {
    var jalaali = require('jalaali-js')

  }
}
