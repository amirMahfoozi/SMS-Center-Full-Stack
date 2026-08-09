export interface Country {
    id: string,
    ownerId?: string,
    resellerId?: string,
    lastUpdatedBy?: string,
    lastupdatedDate?: string,
    dateAdded?: string,
    friendlyName: string,

    countryName: string,
    isoCountry: string,
    location: string,
    countrycode2: string,
    countrycode3: string,
    countryCodeNumeric: string,
}
