export interface UserTimeLine {
    carrier: UserTimeLineDetails;
    account: UserTimeLineDetails;
    currency: UserTimeLineDetails;
    shortCode: UserTimeLineDetails;
    product: UserTimeLineDetails;
    tag: UserTimeLineDetails;
    smsChannel: UserTimeLineDetails;
    smsPOI: UserTimeLineDetails;
    ContractCompany: UserTimeLineDetails;
}

export interface UserTimeLineDetails {
    isCompeleted: boolean;
    isRequierd: boolean;
    loading: boolean;
}