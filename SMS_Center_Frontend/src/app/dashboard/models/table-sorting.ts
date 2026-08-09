import * as Interfaces from '../interfaces/table';

export class TableSorting implements Interfaces.TabelSorting {
    public constructor() {

        this.isASC = true;
        this.name = '';
        this.default=false;
    }

    name: string;
    isASC: boolean;
    default:boolean;
}
