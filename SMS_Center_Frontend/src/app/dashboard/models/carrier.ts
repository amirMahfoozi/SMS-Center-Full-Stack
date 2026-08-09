import * as Interfaces from '../interfaces/carrier';

export class Carrier implements Interfaces.Carrier {
    public constructor() {
        this.id = '';
        this.friendlyName = '';

        this.trustedCustomer=false;
        this.contractCompany='';
        this.active=false;
        this.inboundAllowed=false;
        this.outboundAllowed=false;
        this.setTest=false;
        this.selfsIgnEdUp=false;
        this.carrierType='';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;

    public trustedCustomer: boolean;
    public credibility?: string;
    public contractCompany: string;
    public accountManager?: string;
    public address?: string;
    public comments?: string;
    public active: boolean;
    public inboundAllowed: boolean;
    public outboundAllowed: boolean;
    public setTest: boolean;
    public selfsIgnEdUp: boolean;
    public carrierType: string;
}
