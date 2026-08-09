import * as Interfaces from '../interfaces/editable-global';
import * as ConfigInterfaces from '../interfaces/page_config';
import { TableButton } from '../models/table-button';
import { EntityDefin } from './entity-defin';

export class EditableGlobal implements Interfaces.EditableGlobal {
    public constructor(key: string, order: number) {
        this.key = key;
        this.label = '';
        this.order = order;
    }

    public key: string;
    public order: number;
    public placeholder?: string;
    public label: string;
    public value?: any;
    public controlType?: string;
    public defaultValueUrl?: string;
    public defaultValue?: DropDownValue[];
    public isRequired?: boolean;
    public matchRegex?: string;
    public message?:string;
}


export class ValidationGlobal implements Interfaces.ValidationGlobal {
    public constructor() {
    }

    public isRequired?: boolean;
    public matchRegex?: string;
    public message?:string;
}


export class DropDownValue implements Interfaces.DropDownValue {
    public constructor() {
    }

    public key?: string;
    public value?: string;
}

export class PageConfig implements ConfigInterfaces.PageConfig {
    public constructor() {
        this.tableButton = new TableButton();
        this.editableConfig = new EntityDefin();
        this.url='';
    }

    public tableButton: TableButton;
    public editableConfig: EntityDefin;
    public url:string;
}
