import * as Interfaces from '../interfaces/sms-poi';

export class SMSPOI implements Interfaces.SMSPOI {
    public constructor() {
        this.id = '';

        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.channelId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.accumulationMode = false;
        this.bufferSize = 0;
        this.direction = 0;
        this.priority = 0;
        this.speedLimit = 0;
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public channelId: string;
    public productId?: string;
    public carrierId?: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public accumulationMode: boolean;
    public bufferSize: number;
    public direction: number;
    public endDate?: string;
    public priority: number;
    public serviceType?: string;
    public speedLimit: number;
    public startDate?: string;
    public timeMask?: string;
    public buffRemOdesChadUle?: string;
}
