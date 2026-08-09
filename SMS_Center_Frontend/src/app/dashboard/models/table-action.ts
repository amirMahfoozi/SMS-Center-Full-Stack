import * as Interfaces from '../interfaces/table';

export class TableAction implements Interfaces.TabelAction {
    public constructor() {

        this.name = '';
        this.url = '';
        this.icon = '';
        this.isApi=false;
    }

    name:string;
    url:string;
    icon:string;
    isApi:boolean;
}
