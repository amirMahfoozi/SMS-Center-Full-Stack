import { PCardTableSortabelButtonModel } from "./pcard-table-sortable-button-model";

export class PCardTableModel {

    public constructor(tableContent?: any,
        editable?: boolean,
        deleteable?: boolean,
        sorting?:PCardTableSortabelButtonModel
        ) {

        this.tableContent = tableContent;

        if (editable == null) {
            this.editable = false;
        } else {
            this.editable = editable;
        }

        if (deleteable == null) {
            this.deleteable = false;
        } else {
            this.deleteable = deleteable;
        }

        if (sorting == null) {
            this.sorting = new PCardTableSortabelButtonModel();
        } else {
            this.sorting = sorting;
        }
    }

    public tableContent: any;

    public editable: boolean;

    public deleteable: boolean;

    public sorting: PCardTableSortabelButtonModel;
}