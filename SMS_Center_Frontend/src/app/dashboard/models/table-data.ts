import * as Interfaces from '../interfaces/table';
import { TableAction } from './table-action';
import { TableBody } from './table-body';
import { TableHeader } from './table-header';
import { TablePaging } from './table-paging';

export class TableData implements Interfaces.TableData {
    public constructor() {

        this.tableHeader =[];
        this.tableBody = [];
        this.tablePaging = new TablePaging;
        this.tableButtonAction=[];
        this.tableTopAction=[];
        this.tableShowBody=[];
        this.tableShowHeader=[];
    }

    public tableHeader:Interfaces.TableHeader[];
    public tableBody:Interfaces.TableBody[];
    public tablePaging:Interfaces.TabelPaging;
    public tableTopAction: Interfaces.TabelAction[];
    public tableButtonAction: Interfaces.TabelAction[];
    public tableShowBody: Interfaces.TableBody[];
    public tableShowHeader: Interfaces.TableHeader[];
}
