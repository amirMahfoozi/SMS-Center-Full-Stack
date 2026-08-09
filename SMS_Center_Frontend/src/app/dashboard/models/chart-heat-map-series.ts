export class ChartHeatMapSeries {
    public constructor(inputseries: ChartHeatMapSeriesItems[], inputColors: string[]) {
        this.series = inputseries;
        this.colors = inputColors;
    }

    public series: ChartHeatMapSeriesItems[];
    public colors: string[];
}

export class ChartHeatMapSeriesItems {
    public constructor(inputName: string, inputdata: string) {
        this.name = inputName;
        this.data = inputdata;
    }

    public name: string;
    public data: string;
}
