import * as Interfaces from '../interfaces/auto-rate-compilation';

export class AutoRateCompilation implements Interfaces.AutoRateCompilation {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.carrier = '';
        this.donOtSendReportsToExternalRecipients = false;
        this.ruleEnabled = false;
        this.testRule = false;

    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public incOmMingeMailAccounts?: string;
    public product?: string;
    public filenameMask?: string;
    public mailFromMask?: string;
    public mailTomaSk?: string;
    public mailTextMask?: string;
    public mailSubjectMask?: string;
    public parser?: string;
    public template?: string;
    public ownerNotification?: string;
    public carrierNotification?: string;
    public shortReportRecipients?: string;
    public fullReportRecipients?: string;
    public carrier: string;
    public donOtSendReportsToExternalRecipients: boolean;
    public ruleEnabled: boolean;
    public testRule: boolean;
}
