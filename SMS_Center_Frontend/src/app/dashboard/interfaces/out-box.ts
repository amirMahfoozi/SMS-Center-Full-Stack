export interface OutBox {
    id: string,
    ownerId: string,
    campaignId?: string,
    shortMessage: string,
    sourceAddr: string,
    destAddress: string,
    productId: string,
    smsPoiId: string,
    encrypted: boolean
}
