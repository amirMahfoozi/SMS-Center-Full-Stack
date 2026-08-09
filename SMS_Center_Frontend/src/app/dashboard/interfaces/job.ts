export interface Job {
    id: string,
    ownerId: string,
    resellerId: string,
    lastUpdatedBy: string,
    lastupdatedDate: string,
    dateAdded: string,
    friendlyName: string,
    jobType: string,
    jobDate: string,
    jobSubject: string,
    jobText: string,
    jobAttachments?: string,
}
