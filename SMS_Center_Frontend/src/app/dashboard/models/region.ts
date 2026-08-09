import * as Interfaces from '../interfaces/region';

export class Region implements Interfaces.Region {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
    public name?: string;
}
