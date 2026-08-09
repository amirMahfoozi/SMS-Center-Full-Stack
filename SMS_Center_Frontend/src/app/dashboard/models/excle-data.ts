export class ExcleData {
    public constructor(
        excelHeader: any[] = [],
        excleBody: any[][] = []
    ) {
        this.excelHeader = excelHeader;
        this.excleBody = excleBody;
    }

    public excelHeader: any[];
    public excleBody: any[][];
}

export class ExcleFinalData {
    public constructor() {
        this.excelHeader = [];
        this.excleBody = [];
    }

    public excelHeader: any[];
    public excleBody: any[];
}
