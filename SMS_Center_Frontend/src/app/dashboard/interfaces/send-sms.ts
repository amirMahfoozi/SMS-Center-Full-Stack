export interface SendSMS {
    id:string,
    ownerId:string,
    productId:string,
    sourceAddr: string,
    campaignId?:string,
    destAddress: string,
    shortMessage: string,
    encrypted:boolean,
    smsPoiId:string,
}
