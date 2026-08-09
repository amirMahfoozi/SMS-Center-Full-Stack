export interface EntityDefin {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName?: string,

    name?: string,
    endpoint: string,
    fields: Field[],
}

export interface Field {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName?: string,

    fieldName?: string,
    fieldDatatype: string,
    label: string,
    hint: string,
    
    defValue:string,
    fieldDataRef: string,
    pattern?: string,
    haspAttern: boolean,
    ismAndaTory: boolean,
    isPrivate: boolean,
    isPassword: boolean,
    noEditable: boolean,
    validationType?: string,
    validations?: string
}

export interface DropDownValue {
    key?: string,
    value?: string,
}
