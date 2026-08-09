import * as Interfaces from '../interfaces/privilege';

export class Privilege implements Interfaces.Privilege {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
}
