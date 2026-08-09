import * as Interfaces from '../interfaces/email-rule';

export class EmailRule implements Interfaces.EmailRule {
    public constructor() {
        this.id = '';
        this.friendlyName = '';
        this.ownerId = '';
        this.resellerId = '';
        this.lastUpdatedBy = '';
        this.lastupdatedDate = '';
        this.dateAdded = '';
        this.carid = '';
        this.carrEpOrtMode = false;
        this.mailFrom = '';
        this.ownerReportMode = false;
        this.productId = '';
        this.ruleEnable = false;
        this.interfaceType = '';
        this.ruleOrder = 0;
        this.testRule = false;
    }

    public id: string;
    public ownerId: string;
    public resellerId: string;
    public lastUpdatedBy: string;
    public lastupdatedDate: string;
    public dateAdded: string;
    public friendlyName: string;
    public carid: string;
    public carrEpOrtMode: boolean;
    public filename?: string;
    public mailFrom: string;
    public mailSubj?: string;
    public mailTo?: string;
    public emailTextMask?: string;
    public ownerReportMode: boolean;
    public productId: string;
    public reportRecipients?: string;
    public ruleEnable: boolean;
    public interfaceType: string;
    public ruleName?: string;
    public ruleOrder: number;
    public ruleType?: string;
    public testRule: boolean;
}
