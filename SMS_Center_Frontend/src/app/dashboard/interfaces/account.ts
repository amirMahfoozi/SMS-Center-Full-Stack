export interface Account {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,
    
    accbalthreshold1: number,
    accbalthreshold2: number,
    accbalthreshold3: number,
    accbalthreshold4: number,
    accbalthreshold5: number,

    acccrthreshold1: number,
    acccrthreshold2: number,
    acccrthreshold3: number,
    acccrthreshold4: number,
    acccrthreshold5: number,

    accSendBalanceAlerts: boolean,
    clientCredit: number,
    vendorCredit: number,
    description: string,
    prepaid: boolean,
}
