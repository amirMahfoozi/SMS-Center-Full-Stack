
export class ApiResponseTable {
    public constructor() {
        this.totalPages=0;
        this.totalElements=0;
        this.last=false;
        this.size=0;
        this.number=0;
        this.numberOfElements=0;
        this.first=false;
        this.empty=false;
    }
    content?: any[];
    pageable?: any;
    totalPages: number;
    totalElements: number;
    last: boolean;
    size: number;
    number: number;
    url?: string;
    sort?:any;
    numberOfElements: number;
    first: boolean;
    empty: boolean;
}
