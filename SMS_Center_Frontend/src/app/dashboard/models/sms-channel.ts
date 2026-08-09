import * as Interfaces from '../interfaces/sms-channel';

export class SMSChannel implements Interfaces.SMSChannel {
    public constructor() {

        this.id = '';
        this.ownerId = '';
        this.resellerId = '';
        this.carrier = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.friendlyName = '';

        this.addrEsSnPi = 0;
        this.addressRange = '';
        this.addressTon = 0;
        this.allowedConnects = 0;
        this.allowedDataCodingList = '';
        this.allowedDsTnPi = '';
        this.alloWeDdStTon = '';
        this.allowedSenderId = '';
        this.allowedsrcnpi = '';
        this.allowedSrCtOn = '';
        this.bufferClient = 0;
        this.buffersEnd = 0;
        this.dataCodingTranslation = 0;
        this.defaultDataCoding = 0;
        this.dlrPusHurlTemplate = '';
        this.enabled = false;

        this.fastResponsesEgMent = 0;
        this.limSpeedReceive = 0;
        this.limSpeedsEnd = 0;
        this.optFieldsForReceipt = 0;
        this.port = 0;
        this.rejectUncompletedLongMsg = 0;
        this.rejectToolOnGmSg = 0;
        this.reportPort = 0;
        this.repUshDeliveryReports = 0;

        this.rxenabled = false;
        this.sendBindToClient = false;
        this.sendTextInPayload = 0;
        this.statefulConcAtmSg = 0;

        this.submitAttempts = 0;
        this.submitInterval = 0;
        this.submitRetryInterval = 0;

        this.targetDataCoding = 0;
        this.timeout = 0;
        this.txEnabled = false;
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public carrier: string;
    public partnerDirection?: string;
    public bindType?: string;
    public protocol?: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public channelsTatUs?: string;
    public addrEsSnPi: number;
    public addressRange: string;
    public addressTon: number;
    public allowedConnects: number;
    public allowedDataCodingList: string;
    public allowedDsTnPi: string;
    public alloWeDdStTon: string;
    public allowedSenderId: string;
    public allowedsrcnpi: string;
    public allowedSrCtOn: string;
    public bufferClient: number;
    public buffersEnd: number;
    public bufferVendor?: string;
    public dataCodingTranslation: number;
    public defaultDataCoding: number;
    public dlrPusHurlTemplate: string;
    public enabled: boolean;
    public fastResponse?: string;
    public fastResponsesEgMent: number;
    public finalsTatUs?: string;
    public guid?: string;
    public ip?: string;
    public limSpeedReceive: number;
    public limSpeedsEnd: number;
    public localAddress?: string;
    public mopusHurlTemplate?: string;
    public name?: string;
    public optFieldsForReceipt: number;
    public passwordHash?: string;
    public port: number;
    public postTemplate?: string;
    public rejectUncompletedLongMsg: number;
    public rejectToolOnGmSg: number;
    public report?: string;
    public repOrTip?: string;
    public reportPort: number;
    public repUshDeliveryReports: number;
    public reqRepeatPeriodList?: string;
    public reroutesTatuSlIst?: string;
    public routingsTopCodeList?: string;
    public rxenabled: boolean;
    public segmentConcatenationTimeout?: string;
    public sendBindToClient: boolean;
    public sendTextInPayload: number;
    public statefulConcAtmSg: number;
    public statusReqTemplate?: string;
    public submitAttempts: number;
    public submitInterval: number;
    public submitRetryInterval: number;
    public systemId?: string;
    public systemType?: string;
    public targetDataCoding: number;
    public timeout: number;
    public txEnabled: boolean
}
