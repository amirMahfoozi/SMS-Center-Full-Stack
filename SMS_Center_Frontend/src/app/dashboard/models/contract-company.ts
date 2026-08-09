import * as Interfaces from '../interfaces/contract-company';

export class ContractCompany implements Interfaces.ContractCompany {
    public constructor() {
        this.id = '';
        this.friendlyName = '';

        this.invoiceFilenamePattern = '';
        this.invoicedEtaIlSfIleNamePattern = '';
        this.invoiceReferenceNumberFormat = '';
        this.currentInvoiceNumber = '';
        this.emailAddressTo = '';
        this.selfcareurl = '';
        this.customerportalurl = '';
        this.payPalAccount = '';
        this.paypalurl = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;

    public invoiceFilenamePattern: string;
    public invoicedEtaIlSfIleNamePattern: string;
    public invoiceReferenceNumberFormat: string;
    public currentInvoiceNumber: string;
    public emailAddressTo: string;
    public selfcareurl: string;
    public customerportalurl: string;
    public payPalAccount: string;
    public paypalurl: string;

}
