import * as Interfaces from '../interfaces/payment-mapping';

export class PaymentMapping implements Interfaces.PaymentMapping {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';

        this.payment = '';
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

    public payment: string;
    public mapFullInvoiceAmount: number;
    public mapFulldoCumEnTaMount: number;
    public specifyAmountTomAp: number;
    public mappedAutomated: boolean;
}
