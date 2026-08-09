export class ChartMissingValuesItems{
    public constructor(inputName: string, inputData: Number) {
        this.name = inputName;
        this.data = inputData;
    }

    public name: string;
    public data?: Number;
}

export class ChartMissingValues{
    public constructor(inputSeries: ChartMissingValuesItems[], inputLabels: Number[]) {
        this.series = inputSeries;
        this.labels = inputLabels;
    }

    public series: ChartMissingValuesItems[];
    public labels: Number[];
}
