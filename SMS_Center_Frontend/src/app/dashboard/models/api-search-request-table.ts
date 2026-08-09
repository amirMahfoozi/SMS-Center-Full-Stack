
export class ApiSearchRequestTable {
    public constructor() {
        this.orderBy = '';
        this.page = 1;
        this.size = 10;
        this.paginate = true;
        this.direction = '';
        this.search = '';
        this.url='';
    }
    orderBy: string;
    direction: string;
    page: number;
    size: number;
    paginate: boolean;
    search: string;
    url:string;
}
