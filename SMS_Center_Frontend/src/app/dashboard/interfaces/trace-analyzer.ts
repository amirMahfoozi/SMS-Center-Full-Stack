export interface TraceAnalyzer {
    id: string,
    ownerId: string,
    resellerId: string,
    lastUpdatedBy: string,
    lastupdatedDate: string,
    dateAdded: string,
    friendlyName: string,
    carrier: string,
    channelId?: string,
    hostName: string,
    startDate?: string,
    endDate?: string,
}
