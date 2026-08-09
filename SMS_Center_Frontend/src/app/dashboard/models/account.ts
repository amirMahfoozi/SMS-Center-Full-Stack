import * as Interfaces from '../interfaces/account';

export class Account implements Interfaces.Account {
    public constructor() {
        this.id = '';
        this.friendlyName = '';

        this.accbalthreshold1 = 0;
        this.accbalthreshold2 = 0;
        this.accbalthreshold3 = 0;
        this.accbalthreshold4 = 0;
        this.accbalthreshold5 = 0;
        this.acccrthreshold1 = 0;
        this.acccrthreshold2 = 0;
        this.acccrthreshold3 = 0;
        this.acccrthreshold4 = 0;
        this.acccrthreshold5 = 0;
        this.accSendBalanceAlerts = false;
        this.clientCredit = 0;
        this.vendorCredit = 0;
        this.description = '';
        this.prepaid = false;
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
    public accbalthreshold1: number;
    public accbalthreshold2: number;
    public accbalthreshold3: number;
    public accbalthreshold4: number;
    public accbalthreshold5: number;
    public acccrthreshold1: number;
    public acccrthreshold2: number;
    public acccrthreshold3: number;
    public acccrthreshold4: number;
    public acccrthreshold5: number;
    public accSendBalanceAlerts: boolean;
    public clientCredit: number;
    public vendorCredit: number;
    public description: string;
    public prepaid: boolean;
}
