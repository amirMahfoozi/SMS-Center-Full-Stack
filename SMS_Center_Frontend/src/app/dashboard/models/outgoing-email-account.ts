import * as Interfaces from '../interfaces/outgoing-email-account';

export class OutgoingEmailAccount implements Interfaces.OutgoingEmailAccount {
    public constructor() {
        this.id='';
        this.ownerId='';
        this.resellerId='';
        this.lastUpdatedBy='';
        this.lastupdatedDate='';
        this.dateAdded='';
        this.friendlyName='';
        this.serverType='';
        this.serveRip='';
        this.serverPort='';
        this.usestarttls=false;
        this.senderAddress='';
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public name?: string;
    public accountIds?: string;
    public serverType: string;
    public serveRip: string;
    public serverPort: string;
    public helloCommand?: string;
    public usestarttls: boolean;
    public userName?: string;
    public passwordHash?: string;
    public senderAddress: string;
    public fromName?: string;
    public contractCompany?: string;
}
