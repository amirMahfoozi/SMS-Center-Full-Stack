import * as Interfaces from '../interfaces/table';
import { TabelAction } from "../interfaces/table";

export class TableButton implements Interfaces.TableButton {
    public constructor() {
        
        this.tableButtonAction = [
            { name: 'public.edit', url: 'edit', icon: 'bx bx-edit' ,isApi:true},
            { name: 'public.delete', url: 'delete', icon: 'bx bx-trash' ,isApi:true},
        ];
        this.tableTopAction = [];
    }

    public tableTopAction: TabelAction[];
    public tableButtonAction: TabelAction[];
}
