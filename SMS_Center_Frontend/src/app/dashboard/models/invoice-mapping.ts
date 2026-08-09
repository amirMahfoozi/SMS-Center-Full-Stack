import * as Interfaces from '../interfaces/invoice-mapping';

export class InvoiceMapping implements Interfaces.InvoiceMapping {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';

        this.invoiceField = '';
        this.mapFullInvoiceAmount = 0;
        this.mapFulldoCumEnTaMount = 0;
        this.specifyAmountTomAp = 0;
        this.mappedAutomated = false;
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;

    public invoiceField: string;
    public mapFullInvoiceAmount: number;
    public mapFulldoCumEnTaMount: number;
    public specifyAmountTomAp: number;
    public mappedAutomated: boolean;
}
