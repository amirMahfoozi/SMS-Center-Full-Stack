export class PCardTableSortabelButtonModel {

    public constructor(sortColumn?:string,
        desc?:boolean,
        sortable?:boolean) {

        if (sortColumn == null) {
            this.sortColumn = '';
        } else {
            this.sortColumn = sortColumn;
        }

        if (desc == null) {
            this.desc = false;
        } else {
            this.desc = desc;
        }

        if (sortable == null) {
            this.sortable = true;
        } else {
            this.sortable = sortable;
        }
    }

    public sortColumn:string;

    public desc:boolean;
    
    public sortable: boolean;
}