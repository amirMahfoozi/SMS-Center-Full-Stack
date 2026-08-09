export interface ServiceNotification {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,
    
    notIfType: string,
    notifDate: string,
    notIfSubject: string,
    notIfText: string,
    notIfAttachments?: string,
}