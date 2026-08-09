import * as Interfaces from '../interfaces/date-picker';


export class DatePickerYear {

    public constructor(labelInput: string) {
        this.monthList = [];
        this.label = labelInput;
    }

    public label: string;
    public monthList: DatePickerMonth[];
}


export class DatePickerMonth {

    public constructor(labelInput: string, orderInput: number) {
        this.dayList = [];
        this.label = labelInput;
        this.order = orderInput;
    }

    public label: string;
    public order: any;
    public value?:string;
    public dayList: DatePickerDay[];
}


export class DatePickerDay implements Interfaces.DatePicker {

    public constructor(isEnableInput: boolean, labelInput: string) {
        this.isEnable = isEnableInput;
        this.label = labelInput;
        this.isactive = false;
    }

    public label: string;
    public isactive?: boolean;
    public isEnable: boolean;
}


export class OneDayModel {

    public constructor(
        dayinput: number
        , monthinput: number
        , yearinput: number
    ) {
        this.day = dayinput;
        this.month = monthinput;
        this.year = yearinput;
    }

    public day: number;
    public month: number;
    public year: number;
}
