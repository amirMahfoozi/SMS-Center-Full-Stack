import * as Interfaces from '../interfaces/out-box';

export class OutBox implements Interfaces.OutBox {
    public constructor() {
        this.id = '';
        this.ownerId = '';
        this.shortMessage = '';
        this.sourceAddr = '';
        this.destAddress = '';
        this.productId = '';
        this.smsPoiId = '';
        this.encrypted = false;
    }

    public id: string;
    public ownerId: string;
    public campaignId?: string;
    public shortMessage: string;
    public sourceAddr: string;
    public destAddress: string;
    public productId: string;
    public smsPoiId: string;
    public encrypted: boolean
}
