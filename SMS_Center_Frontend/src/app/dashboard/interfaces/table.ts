export interface TableBody {
    data:any[];
    rowNum:number;
    id:string;
}

export interface TableHeader {
    name: string;
    order: number;
    width: number;
    sort: string;
    hide:boolean;
}

export interface TableData {
    tableHeader:TableHeader[];
    tableBody:TableBody[];
    tablePaging:TabelPaging;
    tableTopAction:TabelAction[];
    tableButtonAction:TabelAction[];
    tableShowHeader:TableHeader[];
    tableShowBody:TableBody[];
}

export interface TableButton {
    tableTopAction:TabelAction[];
    tableButtonAction:TabelAction[];
}


export interface TabelPaging {
    sorted:boolean;
    offset:number;
    pageNumber:number;
    pageSize:number;
    paged:boolean;
    totalPages:number;
    totalElements:number;
    last:boolean;
    first:boolean;
    empty:boolean;
    pagingList:number[];
}


export interface TabelAction {
    name:string;
    url:string;
    icon:string;
    isApi:boolean;
}

export interface TabelSorting {
    name:string;
    isASC:Boolean;
    default:Boolean;
}