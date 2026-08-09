import * as Interfaces from '../interfaces/product-type';

export class ProductType implements Interfaces.ProductType {
    public constructor() {
        this.id = '';
        this.financeOnly = false;
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;

    public typeName?: string;
    public chargedEscriptIon?: string;
    public unit?: string;
    public financeOnly: boolean;
}
