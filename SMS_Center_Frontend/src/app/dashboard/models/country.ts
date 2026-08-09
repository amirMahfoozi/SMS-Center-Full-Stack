import * as Interfaces from '../interfaces/country';

export class Country implements Interfaces.Country {
    public constructor() {
        this.id = '';
        this.countryName = '';
        this.isoCountry = '';
        this.location = '';
        this.countrycode2 = '';
        this.countrycode3 = '';
        this.countryCodeNumeric = '';
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;

    public countryName: string;
    public isoCountry: string;
    public location: string;
    public countrycode2: string;
    public countrycode3: string;
    public countryCodeNumeric: string;
}
