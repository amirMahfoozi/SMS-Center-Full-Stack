export interface InvoiceMapping {
    id: string,
    ownerId: string,
    resellerId: string,
    lastUpdatedBy: string,
    lastupdatedDate: string,
    dateAdded: string,
    friendlyName: string,

    invoiceField: string,
    mapFullInvoiceAmount: number,
    mapFulldoCumEnTaMount: number,
    specifyAmountTomAp: number,
    mappedAutomated: boolean,
}