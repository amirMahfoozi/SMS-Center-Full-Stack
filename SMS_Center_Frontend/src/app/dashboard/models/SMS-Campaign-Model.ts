
export class SMSCampaignModel {

    constructor() {
        this.aleRteMails = [];
        this.filePath=``;
    }


    public productId!: string;
    public sourceAddr?: string;
    public aleRteMails: string[];
    public messageTosEnd?: string;
    public variableValues?: string;
    public filePath: string;
    public numberFile!: string;
    public messageTemplateId!: string;
    public numbersEgMentIds!: string;
    public campaignType!: string;
    public buttonActIoNurl!: string;
    public buttonCaption!: string;
    public campaignDeScr!: String;
    public replyTempLid!: string;
    public finishDate!: string;
    public groupId!: string;
    public messagesPliTmOde!: string;
    public schedule!: string;
    public senderName!: string;
    public statusId!: string;
    public tagIds!: string;
    public templateContentFile!: string;
    public errorCause!: string;
    public id!: string;
    public ownerId!: string;
    public resellerId!: string;
    public lastUpdatedBy!: string;
    public dateUpdated!: string;
    public dateAdded!: string;
    public friendlyName!: string;


    public expectUserResp!: boolean;


    public failureThreshold!: Number;
    public pausedRowNumber!: Number;
    public contactCount!: Number;
    public rejectedcnt!: Number;
    public duplicated!: Number;
    public senTcNt!: Number;
    public qeuedcnt!: Number;
    public delIveReDcNt!: Number;
    public undeLiveReDcNt!: Number;

}
