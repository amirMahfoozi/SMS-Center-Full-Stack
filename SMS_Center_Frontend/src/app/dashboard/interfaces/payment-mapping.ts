export interface PaymentMapping {
    id: string,
    ownerId: string,
    resellerId: string,
    lastUpdatedBy: string,
    lastupdatedDate: string,
    dateAdded: string,
    friendlyName: string,

    payment: string,
    mapFullInvoiceAmount: number,
    mapFulldoCumEnTaMount: number,
    specifyAmountTomAp: number,
    mappedAutomated: boolean,
}