import * as Interfaces from '../interfaces/unit';

export class Unit implements Interfaces.Unit {
    public constructor() {
        this.id = '';
        this.unitName = '';
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;

    public unitName: string;
}
