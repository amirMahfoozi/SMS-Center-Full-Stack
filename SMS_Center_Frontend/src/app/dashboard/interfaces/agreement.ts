export interface Agreement {
    id: string,
    ownerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    resellerId?: string,
    carrierId?: string,
    accountId?: string,

    asIncoming: boolean,
    asOutgoing: boolean,

    startDate?: string,
    endDate?: string,
    legalInfo?: string,
    financialParaMs?: string,
    rateNotificationPeriod?: string,
    notifications?: string,
    friendlyName?: string,

    crossMonthlyInvoicesPlItTing: boolean,
    addTaxPercentToesTimAtedAmount: number,
    defaultRateTechnicalAleRteMails?: string,
    defaultRateFinancialAleRteMails?: string,

    vatNumber?: string,
    includeInServiceNotifications?: string,
    attachmentAndLink?: string,

    sepAraTeemAils: boolean,
    comments?: string,

}
