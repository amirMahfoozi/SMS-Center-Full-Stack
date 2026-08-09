import * as Interfaces from '../interfaces/tag';

export class Tag implements Interfaces.Tag {
    public constructor() {
        this.id = '';
        this.count = 0;
        this.createDate = '';
        this.name = '';
        this.friendlyName = '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
    public count: number;
    public createDate: string;
    public name: string;
}
