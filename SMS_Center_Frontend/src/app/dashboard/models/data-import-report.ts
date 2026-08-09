export class DataImportReport {
    public constructor(
    ) {
        this.recordFileCount = 0;
        this.resultAnswer = [];
        this.errorMessage = '';
        this.isSuccess=false;
    }

    public recordFileCount: number;
    public resultAnswer: any[];
    public errorMessage: string;
    public isSuccess:boolean;
}
