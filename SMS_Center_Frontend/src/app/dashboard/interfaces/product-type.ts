export interface ProductType {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,

    typeName?: string,
    chargedEscriptIon?: string,
    unit?: string,
    financeOnly:boolean,
}
