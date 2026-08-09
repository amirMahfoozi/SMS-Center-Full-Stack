import * as Interfaces from '../interfaces/job';

export class Job implements Interfaces.Job {
    public constructor() {
        this.id='';
        this.ownerId='';
        this.resellerId='';
        this.lastUpdatedBy='';
        this.lastupdatedDate='';
        this.dateAdded='';
        this.friendlyName='';
        this.jobType='';
        this.jobDate='';
        this.jobSubject='';
        this.jobText='';
    }

    public id:string;
    public ownerId:string;
    public resellerId:string;
    public lastUpdatedBy:string;
    public lastupdatedDate:string;
    public dateAdded:string;
    public friendlyName:string;
    public jobType:string;
    public jobDate:string;
    public jobSubject:string;
    public jobText:string;
    public jobAttachments?:string;
}
