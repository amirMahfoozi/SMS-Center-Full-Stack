import * as Interfaces from '../interfaces/recurring-fee';

export class RecurringFee implements Interfaces.RecurringFee {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId='';
        this.resellerId='';
        this.lastUpdatedBy='';
        this.lastupdatedDate='';
        this.dateAdded='';
        this.partnerDirection='';
        this.confirmInvoice= false;
        this.invoiceGroupIndex=0;
        this.rate=0;
        this.accountId='';
    
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public partnerDirection: string;
    public confirmInvoice: boolean;
    public invoiceGroupIndex: number;
    public rate: number;
    public accountId: string;
    public friendlyName: string;
    public details?: string;
    public productTypeField?: string;
    public volume?: string;
    public startDate?: string;
    public endDate?: string;
    public createChargeAt?: string;
    public productVolumeThreshold?: string;
    public comments?: string;
}
