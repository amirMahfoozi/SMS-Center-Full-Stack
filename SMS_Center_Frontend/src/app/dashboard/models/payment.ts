import * as Interfaces from '../interfaces/payment';

export class Payment implements Interfaces.Payment {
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

        this.makeAutomaPpiNg = false;
        this.banksTateMentaMount = 0;;
        this.amountDebited = 0;;
        this.bankFee = 0;;
        this.coveredAmount = 0;;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public contractCompany?: string;
    public payAmountAgrCurrency?: string;
    public payCurrencyCode?: string;
    public accCurrencyCode?: string;
    public bankAccount?: string;
    public carrier: string;
    public accountId: string;
    public paymentDate?: string;
    public expiryDate?: string;
    public registrationDate?: string;
    public ref?: string;
    public direction?: string;
    public banksTateMentaMount: number;
    public amountDebited: number;
    public bankFee: number;
    public coveredAmount: number;
    public status?: string;
    public confirmingDocument?: string;
    public makeAutomaPpiNg: boolean;
    public comment?: string;
}
