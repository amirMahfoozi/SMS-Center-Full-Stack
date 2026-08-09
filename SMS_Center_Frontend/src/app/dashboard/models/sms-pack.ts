import * as Interfaces from '../interfaces/sms-pack';

export class SmsPack implements Interfaces.SmsPack {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.name = '';
        this.subscriptionCost = 0;
        this.smsIncluded = false;
        this.priority = 0;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public name: string;
    public subscriptionCost: number;
    public smsIncluded: boolean;
    public priority: number;
    public friendlyName: string;
    public description?: string;
    public packPurpose?: string;
    public vatPercent?: string;
    public currencyId?: string;
    public startDate?: string;
    public endDate?: string;
    public contractCompanyId?: string;
    public forcedMessageText?: string;
    public carriers?: string;
    public smsChannelIds?: string;
}
