import * as Interfaces from '../interfaces/service-notification';

export class ServiceNotification implements Interfaces.ServiceNotification {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.notIfType= '';
        this.notifDate= '';
        this.notIfSubject= '';
        this.notIfText= '';
    }

    public id: string;
    public ownerId?: string;
    public resellerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public friendlyName: string;
   
    public notIfType: string;
    public notifDate: string;
    public notIfSubject: string;
    public notIfText: string;
    public notIfAttachments?: string;
}
