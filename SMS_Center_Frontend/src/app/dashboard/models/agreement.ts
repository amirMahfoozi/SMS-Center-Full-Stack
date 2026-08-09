import * as Interfaces from '../interfaces/agreement';

export class Agreement implements Interfaces.Agreement {
    public constructor() {
        this.id = '';
        this.asIncoming = false;
        this.asOutgoing = false;
        this.crossMonthlyInvoicesPlItTing = false;
        this.addTaxPercentToesTimAtedAmount = 0;
        this.sepAraTeemAils=false;
    }

    public id: string;
    public ownerId?: string;
    public lastUpdatedBy?: string;
    public lastupdatedDate?: string;
    public dateAdded?: string;
    public resellerId?: string;
    public carrierId?: string;
    public accountId?: string;
    public asIncoming: boolean;
    public asOutgoing: boolean;
    public startDate?: string;
    public endDate?: string;
    public legalInfo?: string;
    public financialParaMs?: string;
    public rateNotificationPeriod?: string;
    public notifications?: string;
    public friendlyName?: string;
    public crossMonthlyInvoicesPlItTing: boolean;
    public addTaxPercentToesTimAtedAmount: number;
    public defaultRateTechnicalAleRteMails?: string;
    public defaultRateFinancialAleRteMails?: string;
    public vatNumber?: string;
    public includeInServiceNotifications?: string;
    public attachmentAndLink?: string;
    public sepAraTeemAils: boolean;
    public comments?: string;
}
