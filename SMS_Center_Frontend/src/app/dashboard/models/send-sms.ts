import * as Interfaces from '../interfaces/send-sms';
import { Guid } from 'guid-typescript';

export class SendSMS implements Interfaces.SendSMS {
    public constructor() {

        this.sourceAddr = '';
        this.destAddress = '';
        this.shortMessage = '';
        this.ownerId = '';
        this.productId = '';
        this.id = String(Guid.create());
        this.encrypted = false;
        this.smsPoiId = '';
    }

    public id: string;
    public ownerId: string;
    public campaignId?: string;
    public productId: string;
    public sourceAddr: string;
    public destAddress: string;
    public shortMessage: string;
    public encrypted: boolean;
    public smsPoiId: string;
}
