import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DatePickerMonth, DatePickerYear, OneDayModel } from '../../models/date-picker';
import { DatePipe, getLocaleFirstDayOfWeek } from '@angular/common';
import { PersianCalendarService } from 'src/app/services/persian-calendar-service';
import { PersianCalendarNewService } from 'src/app/services/persian-calendar-new-service';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { DatePickerDayModel } from 'src/app/models/Date-model';

@Component({
  selector: 'app-data-picker',
  templateUrl: './data-picker.component.html',
  styleUrls: ['./data-picker.component.css']
})

export class DataPickerComponent implements OnInit {

  constructor(
    public datepipe: DatePipe
    , private dateService: PersianCalendarNewService
    , private sanitizer: DomSanitizer
    , private translate: TranslateService
  ) {
    this.isRtl = false;
    this.isGregorian = true;
    this.thisMonthNumber = 0;
    this.thisYearNumber = 0;


  }

  @Output() changeVariableMonth = new EventEmitter<string>();


  public thisMonth!: DatePickerMonth;

  public thisWeekWithPadding: boolean = true;

  public downloadJsonHref: any;

  @Input() childProp = '';

  @Input() showProp = '';

  @Output() childPropChange = new EventEmitter<string>();


  public selectedDate: any;

  public selectedTime: any;

  public backendValue: any;

  public showValue: any;

  public thisDate: any;

  public finalDate!: Date;

  public thisNewMonth: any;

  public isRtl: boolean;

  public isGregorian: boolean;

  public thisMonthNumber: number;

  public thisYearNumber: number;

  public dateString: string = ``;

  public timeString: string = `00:00:00`;

  public ngOnInit(): void {

    this.thisDate = new Date();
    var thisCulture = this.translate.currentLang;

    if (thisCulture == 'fa') {
      this.isRtl = true;
      this.isGregorian = false;
    } else {
      this.isRtl = false;
      this.isGregorian = true;
    }

    var thisNewMonth = this.dateService.getMonth(this.thisDate, this.translate.currentLang, this.isGregorian);
    if (!thisNewMonth) {
      this.thisNewMonth = [];
    } else {
      this.thisNewMonth = thisNewMonth;

      if (thisNewMonth?.year
        && thisNewMonth?.month) {

        this.thisMonthNumber = parseInt(thisNewMonth.month);
        this.thisYearNumber = thisNewMonth.year;

      }
    }
  }

  public changeCalender() {
    this.isGregorian = !this.isGregorian;

    var thisNewMonth = this.dateService.getMonth(this.thisDate, this.translate.currentLang, this.isGregorian);
    if (!thisNewMonth) {
      this.thisNewMonth = [];
    } else {
      this.thisNewMonth = thisNewMonth;
      if (this.thisNewMonth.length == 42) {
        this.thisWeekWithPadding = false;
      } else {
        this.thisWeekWithPadding = true;
      }
      if (thisNewMonth?.year
        && thisNewMonth?.month) {

        this.thisMonthNumber = parseInt(thisNewMonth.month);
        this.thisYearNumber = thisNewMonth.year;

      }
    }
  }

  public setNextMonth() {

    this.thisDate.setMonth(this.thisDate.getMonth() + 1);
    this.thisDate.setDate(1);
    var thisNewMonth = this.dateService.getMonth(this.thisDate, this.translate.currentLang, this.isGregorian);
    if (!thisNewMonth) {
      this.thisNewMonth = [];
    } else {
      this.thisNewMonth = thisNewMonth;
      if (this.thisNewMonth.length == 42) {
        this.thisWeekWithPadding = false;
      } else {
        this.thisWeekWithPadding = true;
      }
      if (thisNewMonth?.year
        && thisNewMonth?.month) {

        this.thisMonthNumber = parseInt(thisNewMonth.month);
        this.thisYearNumber = thisNewMonth.year;

      }
    }
  }

  public setPreviousMonth() {
    this.thisDate.setMonth(this.thisDate.getMonth() - 1);
    this.thisDate.setDate(1);
    var thisNewMonth = this.dateService.getMonth(this.thisDate, this.translate.currentLang, this.isGregorian);
    if (!thisNewMonth) {
      this.thisNewMonth = [];
    } else {
      this.thisNewMonth = thisNewMonth;
      if (this.thisNewMonth.length == 42) {
        this.thisWeekWithPadding = false;
      } else {
        this.thisWeekWithPadding = true;
      }
      if (thisNewMonth?.year
        && thisNewMonth?.month) {

        this.thisMonthNumber = parseInt(thisNewMonth.month);
        this.thisYearNumber = thisNewMonth.year;

      }
    }
  }

  public goToDay() {
    this.thisDate = new Date();
    var thisNewMonth = this.dateService.getMonth(this.thisDate, this.translate.currentLang, this.isGregorian);
    if (!thisNewMonth) {
      this.thisNewMonth = [];
    } else {
      this.thisNewMonth = thisNewMonth;
      if (this.thisNewMonth.length == 42) {
        this.thisWeekWithPadding = false;
      } else {
        this.thisWeekWithPadding = true;
      }
      if (thisNewMonth?.year
        && thisNewMonth?.month) {

        this.thisMonthNumber = parseInt(thisNewMonth.month);
        this.thisYearNumber = thisNewMonth.year;

      }
    }
  }

  public configPadding() {
    if (this.thisMonth.dayList.length > 35) {
      this.thisWeekWithPadding = false;
    } else {
      this.thisWeekWithPadding = true;
    }
  }

  public changeDate(item: DatePickerDayModel) {

    for (let index = 0; index < this.thisNewMonth.days.length; index++) {
      const element = this.thisNewMonth.days[index];
      element.isSelect = false;
    }

    item.isSelect = true;
    if (this.isGregorian) {
      this.finalDate = new Date(this.thisYearNumber, this.thisDate.getMonth(), item.day);
    } else {
      this.finalDate = this.dateService.convertToGregorianDate(this.thisNewMonth.year, this.thisNewMonth.month, item.day);
    }

    this.backendValue = this.datepipe.transform(this.finalDate, 'yyyy-MM-dd hh:mm:ss');
    this.childPropChange.emit(this.backendValue);

  }

  public changeTime() {
    var timeArray = this.selectedTime.split(":");
    this.finalDate.setHours(timeArray[0]);
    this.finalDate.setMinutes(timeArray[1]);
    this.backendValue = this.datepipe.transform(this.finalDate, 'yyyy-MM-dd hh:mm:ss');
    this.childPropChange.emit(this.backendValue);
  }

  public padLeft(num: number, size: number): string {
    let s = num + "";
    while (s.length < size) s = "0" + s;
    return s;
  }
}
