import * as Interfaces from '../interfaces/system-setting';

export class SystemSetting implements Interfaces.SystemSetting {
    public constructor() {
        this.id = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.friendlyName = '';
        this.notIfType = '';
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public notIfType: string;
    public notifDate?: string;
    public notIfSubject?: string;
    public notIfText?: string;
    public notIfAttachments?: string;
}
