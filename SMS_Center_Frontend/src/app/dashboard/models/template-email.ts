import * as Interfaces from '../interfaces/template-email';

export class TemplateEmail implements Interfaces.TemplateEmail {
    public constructor() {
        this.id='';
        this.ownerId='';
        this.resellerId='';
        this.lastUpdatedBy='';
        this.lastupdatedDate='';
        this.dateAdded='';
        this.notIfType='';
        this.friendlyName='';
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
    public notIfHtMl?: string;
    public notIfAttachments?: string;
    public parameters?: string;
}
