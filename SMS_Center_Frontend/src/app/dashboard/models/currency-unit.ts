import * as Interfaces from '../interfaces/currency-unit';

export class CurrencyUnit implements Interfaces.CurrencyUnit {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.currency='';
        this.displayName='';
        this.symbol='';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
    public currency: string;
    public displayName: string;
    public symbol: string;
}
