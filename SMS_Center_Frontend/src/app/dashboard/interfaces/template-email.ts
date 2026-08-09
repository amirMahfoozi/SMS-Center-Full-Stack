export interface TemplateEmail {
    id: string;
    ownerId: string;
    resellerId: string;
    lastUpdatedBy: string;
    lastupdatedDate: string;
    dateAdded: string;
    friendlyName: string;
    notIfType: string;
    notifDate?: string;
    notIfSubject?: string;
    notIfText?: string;
    notIfHtMl?: string;
    notIfAttachments?: string;
    parameters?: string;
}


