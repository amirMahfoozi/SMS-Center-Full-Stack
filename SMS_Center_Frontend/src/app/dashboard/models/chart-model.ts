
export class ChartModel {
    public constructor(
        field: string
        , table: string
        , period: string
        , interval: string
    ) {
        this.field = field;
        this.table = table;
        this.period = period;
        this.interval = interval;
    }

    public field: string;
    public table: string;
    public period: string;
    public interval: string;
}

export class ChartResponseModel {
    public constructor(
        value: any
    ) {
        this.value = value;
    }

    public value: any;
}

export class ChartStandardModel {
    public constructor(
        titles: string[],
        values: any[]
    ) {
        this.titles = titles;
        this.values = values;
    }

    public titles: string[];
    public values: any[];
}