import * as Interfaces from '../interfaces/update-data';

export class UpdateData implements Interfaces.UpdateData {
    public constructor() {

        this.isRequierd = true;
        this.key = "";
        this.fieldType = "text";
        this.label = '';
    }

    public label: string;
    public fieldType: string;
    public defaultValue?: any[];
    public key: string;
    public value: any;
    public isRequierd: boolean;
}
