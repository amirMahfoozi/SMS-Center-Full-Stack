import * as Interfaces from '../interfaces/rate-compilation';

export class RateCompilation implements Interfaces.RateCompilation {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.applyNewRatesTo = '';
        this.absoluterElativeMarkup = 0;
        this.useLongerMatchesForClientMcc = false;
        this.calculateMccRateAsHighestOfItsNetworks = false;
        this.allowDecreases = false;
        this.sendRateUpdateToClient = false;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public clientProduct?: string;
    public mccMncList?: string;
    public rateWithinCountry?: string;
    public rateWithinOneProductAndMccMnc?: string;
    public ratesActiveOn?: string;
    public vendorsCope?: string;
    public vendorList?: string;
    public applyNewRatesTo: string;
    public absoluterElativeMarkup: number;
    public useLongerMatchesForClientMcc: boolean;
    public calculateMccRateAsHighestOfItsNetworks: boolean;
    public allowDecreases: boolean;
    public sendRateUpdateToClient: boolean;
    public statsParameters?: string;
    public startDates?: string;
    public increaseDate?: string;
    public closeType?: string;
}
