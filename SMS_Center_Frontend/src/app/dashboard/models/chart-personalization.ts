import { ChartModel } from "./chart-model";

export class ChartPersonalizationItems {
    public constructor() {
        this.order = 0;
    }

    public id!:string;
    public order: number;
    public title!:string;
    public chartType!:string;
    public chartDetail!:ChartModel;
}

