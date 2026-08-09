export interface ContractCompany {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,

    invoiceFilenamePattern: string,
    invoicedEtaIlSfIleNamePattern: string,
    invoiceReferenceNumberFormat: string,
    currentInvoiceNumber: string,
    emailAddressTo: string,
    selfcareurl: string,
    customerportalurl: string,
    payPalAccount: string,
    paypalurl: string,
}
