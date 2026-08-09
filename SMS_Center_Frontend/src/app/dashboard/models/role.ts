import * as Interfaces from '../interfaces/role';

export class Role implements Interfaces.Role {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.privileges = [];
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
    public name?: string;
    public privileges: string[];
}
