export interface ValidationGlobal {
    isRequired?: boolean,
    matchRegex?: string,
    message?:string,
}

export interface DropDownValue {
    key?: string,
    value?: string,
}

export interface EditableGlobal {
    order:number,
    key: string,
    label: string,
    placeholder?:string,
    value?: any,
    controlType?: string,
    defaultValueUrl?: string,
    defaultValue?: DropDownValue[],
    isRequired?: boolean,
    matchRegex?: string,
    message?:string,
}
