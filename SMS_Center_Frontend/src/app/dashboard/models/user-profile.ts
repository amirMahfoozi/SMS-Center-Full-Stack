import { DatePipe } from '@angular/common';
import * as Interfaces from '../interfaces/user-profile';

export class UserProfile implements Interfaces.UserProfile {
    public constructor(private inputId: string
        , private inputRoles: string[]
        , private inputFirstName: string
        , private inputLastName: string
        , private inputUsername: string
        , private inputImageUrl: string
        , private datePipe: DatePipe
    ) {
        this.id = inputId;
        this.Roles = inputRoles;
        this.FirstName = inputFirstName;
        this.LastName = inputLastName;
        this.Username = inputUsername;
        this.LoginTime = this.datePipe.transform(new Date(), 'HH:mm:ss');;
        this.ImageUrl = inputImageUrl;
    }

    public id?: string;
    public Roles?: string[];
    public FirstName?: string;
    public LastName?: string;
    public Username?: string;
    public LoginTime: string | null;
    public ImageUrl?: string;
}
