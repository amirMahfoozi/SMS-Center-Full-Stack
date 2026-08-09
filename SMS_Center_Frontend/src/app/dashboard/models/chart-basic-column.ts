export class ChartBasicColumnItems{
    public constructor(inputName: string, inputData: Number[]) {
        this.name = inputName;
        this.data = inputData;
    }

    public name: string;
    public data?: Number[];
}

export class ChartBasicColumn{
    public constructor(
        inputSeries: ChartBasicColumnItems[]
        , inputLabels: string[]
        ,inputTooltipFormat:string
        ,inputTitle:string
        ) {
            
        this.series = inputSeries;
        this.labels = inputLabels;
        this.tooltipFormat=inputTooltipFormat;
        this.title=inputTitle;

    }

    public series: ChartBasicColumnItems[];
    public labels: string[];
    public tooltipFormat:string;
    public title:string;
}
