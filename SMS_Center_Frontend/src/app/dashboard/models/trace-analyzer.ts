import * as Interfaces from '../interfaces/trace-analyzer';

export class TraceAnalyzer implements Interfaces.TraceAnalyzer {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.carrier = '';
        this.hostName = '';
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public carrier: string;
    public channelId?: string;
    public hostName: string;
    public startDate?: string;
    public endDate?: string;
}
