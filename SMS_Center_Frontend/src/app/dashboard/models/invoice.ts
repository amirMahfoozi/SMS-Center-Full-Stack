import * as Interfaces from '../interfaces/invoice';

export class Invoice implements Interfaces.Invoice {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.carrier = '';
        this.accountId = '';
        this.amount = 0;
        this.paidAmount = 0;
        this.unpaidAmount = 0;
        this.estimatedAmount = 0;
        this.taxaMount = 0;
        this.presentedAmount = 0;
        this.makeAutomaPpiNg = false;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public carrier: string;
    public accountId: string;
    public amount: number;
    public paidAmount: number;
    public unpaidAmount: number;
    public estimatedAmount: number;
    public taxaMount: number;
    public presentedAmount: number;
    public makeAutomaPpiNg: boolean;
    public friendlyName: string;
    public referenceNumber?: string;
    public invoicesTabledOcUmeNtType?: string;
    public contractCompany?: string;
    public status?: string;
    public dueDate?: string;
    public currency?: string;
    public paymentsTatUs?: string;
    public periodFrom?: string;
    public periodTo?: string;
    public issueDate?: string;
    public regDate?: string;
    public invoiceLastUpdated?: string;
    public fileId?: string;
    public invoicesExtentIon?: string;
}
