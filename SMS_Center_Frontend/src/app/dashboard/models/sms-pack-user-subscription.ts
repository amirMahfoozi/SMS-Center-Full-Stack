import * as Interfaces from '../interfaces/sms-pack-user-subscription';

export class SmsPackUserSubscription implements Interfaces.SmsPackUserSubscription {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.accountBoughtId = '';
        this.priority = 0;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public accountBoughtId: string;
    public smsIncluded?: string;
    public packageTxt?: string;
    public subscriptionDate?: string;
    public smsUsed?: string;
    public smsLocked?: string;
    public priority: number;
    public closeDate?: string;
}
