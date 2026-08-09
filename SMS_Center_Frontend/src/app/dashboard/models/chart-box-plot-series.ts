export class ChartBoxPlotSeriesItem {
    public constructor(inputX: string, inputY: Number[]) {
        this.x = inputX;
        this.y = inputY;
    }

    public x: string;
    public y: Number[];
}

export class ChartBoxPlotseries {
    public constructor(inputName: string, inputType: string, inputData: ChartBoxPlotSeriesItem[]) {
        this.name = inputName;
        this.type = inputType;
        this.data = inputData;
    }

    public name: string;
    public type: string;
    public data: ChartBoxPlotSeriesItem[];
}
