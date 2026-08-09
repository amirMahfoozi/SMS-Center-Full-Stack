import { Dropdown } from 'src/app/models/dropdown';
import * as Interfaces from '../interfaces/entity-defin';

export class Field implements Interfaces.Field {
    public constructor() {
        this.id = '';
        this.label = '';
        this.fieldName = '';
        this.fieldDatatype = '';
        this.hint = '';
        this.defValue = ``;
        this.fieldDataRef = ``;
        this.haspAttern = false;
        this.isPrivate = false;
        this.ismAndaTory = false;
        this.isPassword = false;
        this.noEditable = false;
        this.isInvalid = true;
        this.dropDownValue=[];
        this.isOpenCalender=false;
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName?: string;

    public fieldName: string;
    public fieldDatatype: string;
    public label: string;
    public hint: string;

    public defValue: any;
    public fieldDataRef: string;
    public pattern?: string;
    public haspAttern: boolean;
    public ismAndaTory: boolean;
    public isPrivate: boolean;
    public isPassword: boolean;
    public noEditable: boolean;
    public validationType?: string;
    public validations?: string;

    public message?: string;
    public isInvalid: boolean;
    public isOpenCalender: boolean;
    public dropDownValue: Dropdown[];
}

export class EntityDefin implements Interfaces.EntityDefin {
    public constructor() {
        this.id = '';
        this.endpoint = '';
        this.fields = [];
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName?: string;

    public name?: string;
    public endpoint: string;
    public fields: Field[];
}

export class DropDownValue implements Interfaces.DropDownValue {
    public constructor() {
    }

    public key?: string;
    public value?: string;
}
