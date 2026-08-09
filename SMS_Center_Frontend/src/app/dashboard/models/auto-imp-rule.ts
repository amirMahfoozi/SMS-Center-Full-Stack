import * as Interfaces from '../interfaces/auto-imp-rule';

export class AutoImpRule implements Interfaces.AutoImpRule {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.carid = 0;
        this.mailExtDisable = 0;
        this.presetId = 0;
        this.productId = 0;
        this.ruleEnable = 0;
        this.testRule = 0;

    }

    public id: string;
    public friendlyName: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public carid: number;
    public mailExtDisable: number;
    public presetId: number;
    public productId: number;
    public ruleEnable: number;
    public testRule: number;
    public carrEpOrtMode?: string;
    public emailText?: string;
    public filename?: string;
    public fullReportRecipients?: string;
    public mailFrom?: string;
    public mailSubj?: string;
    public mailTo?: string;
    public ownerReportMode?: string;
    public parser?: string;
    public ruleType?: string;
    public shortReportRecipients?: string;
}
