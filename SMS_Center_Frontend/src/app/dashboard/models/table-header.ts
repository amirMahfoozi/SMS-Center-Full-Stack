import * as Interfaces from '../interfaces/table';

export class TableHeader implements Interfaces.TableHeader {
    public constructor() {

        this.name = '';
        this.order = 0;
        this.width = 0;
        this.sort = '';
        this.hide=true;
    }

    name: string;
    order: number;
    width: number;
    sort: string;
    hide:boolean;
}
