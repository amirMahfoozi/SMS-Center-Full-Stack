export class DateModel {
    public constructor(
    ) {
    }

    public jalali?: DateTranslateModel;
    public gregorian?: DateTranslateModel;

}

export class DateTranslateModel {
    public constructor(
    ) {
        this.month = new MonthModel();
        this.day = new DayModel();
    }

    public year?: number;

    public month: MonthModel;

    public day: DayModel;
}

export class DayWeekModel {
    public constructor(
    ) {
    }
    public dayNameEn?: string;
    public symbolEn?: string;

    public dayNameFa?: string;
    public symbolFa?: string;

    public dayNameFr?: string;
    public symbolFr?: string;
}

export class MonthModel {
    public constructor(
    ) {
    }

    public nameFa?: string;
    public symbolFa?: string;

    public nameFr?: string;
    public symbolFr?: string;

    public nameEn?: string;
    public symbolEn?: string;

    public monthNumber?: number;
}

export class DayModel {
    public constructor(
    ) {
    }

    public nameFa?: string;
    public symbolFa?: string;

    public nameFr?: string;
    public symbolFr?: string;

    public nameEn?: string;
    public symbolEn?: string;

    public dayNumber?: number;
}

export class DatePickerDayModel {
    public constructor(
        day:number,
        isActive:boolean,
        isSelect:boolean,
        isToday:boolean
    ) {
        this.day=day;
        this.isActive = isActive;
        this.isSelect = isSelect;
        this.isToday = isToday;
    }

    public day:number;
    public isActive: boolean;
    public isSelect: boolean;
    public isToday: boolean;
}

export class DatePickerModel {
    public constructor(
    ) {
    }

    public days?:DatePickerDayModel[];
    public month?: string;
    public year?: number;
    public weekDays?:string[];
    public className?:string;
}
