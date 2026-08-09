import * as Interfaces from '../interfaces/user-time-line';

export class UserTimeLine implements Interfaces.UserTimeLine {
    public constructor() {
        this.carrier = new UserTimeLineDetails();
        this.account = new UserTimeLineDetails();
        this.currency = new UserTimeLineDetails();
        this.shortCode = new UserTimeLineDetails();
        this.product = new UserTimeLineDetails();
        this.tag = new UserTimeLineDetails();
        this.smsChannel = new UserTimeLineDetails();
        this.smsPOI = new UserTimeLineDetails();
        this.ContractCompany = new UserTimeLineDetails();
    }

    public carrier: UserTimeLineDetails;
    public account: UserTimeLineDetails;
    public currency: UserTimeLineDetails;
    public shortCode: UserTimeLineDetails;
    public product: UserTimeLineDetails;
    public tag: UserTimeLineDetails;
    public smsChannel: UserTimeLineDetails;
    public smsPOI: UserTimeLineDetails;
    public ContractCompany: UserTimeLineDetails;
}

export class UserTimeLineDetails implements Interfaces.UserTimeLineDetails {
    public constructor() {
        this.isCompeleted = false;
        this.isRequierd = false;
        this.loading=true;
    }

    public isCompeleted: boolean;
    public isRequierd: boolean;
    public loading: boolean;
    public id: any;
}
