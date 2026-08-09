export interface Role {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,
    name?: string,
    privileges: string[],
}
