import * as Interfaces from '../interfaces/charge';

export class Charge implements Interfaces.Charge {
    public constructor() {
        this.id='';
        this.ownerId='';
        this.resellerId='';
        this.lastUpdatedBy='';
        this.lastupdatedDate='';
        this.dateAdded='';
        this.friendlyName='';
        this.carrier='';
        this.accountId='';
        this.productDescription='';
        this.confirmed= false;
        this.groupIndex= 0;
        this.amount= 0;
        this.systemPeriod= 0;
        this.partnerPeriod= 0;
        this.correctionId='';
        this.version='';
        this.mccField='';
        this.mncField='';
        this.network='';
        this.rate= 0;
        this.chargedAmount= 0;
        this.createUpdateInvoices= false;
    
    }

    public id: string;
    public ownerId: string;
    public resellerId?: string;
    public chargedEtAils?: string;
    public chargeType?: string;
    public contractCompany?: string;
    public carrier: string;
    public accountId: string;
    public productDescription: string;
    public confirmed: boolean;
    public groupIndex: number;
    public amount: number;
    public systemPeriod: number;
    public partnerPeriod: number;
    public correctionId: string;
    public version: string;
    public mccField: string;
    public mncField: string;
    public network: string;
    public rate: number;
    public chargedAmount: number;
    public createUpdateInvoices: boolean;
    public productField?: string;
    public productTypeField?: string;
    public chargedIreCtIon?: string;
    public unitsField?: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public volume?: string;
    public serviceCount?: string;
    public lastupDate?: string;
    public countryId?: string;
    public smsSentCount?: string;
    public smsDeliveredCount?: string;
    public smsExpiredCount?: string;
    public smsUndeliveredCount?: string;
    public smsRejectCount?: string;
    public smsUnknownCount?: string;
}
