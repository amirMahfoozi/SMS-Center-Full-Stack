import { Component, OnInit } from '@angular/core';
import { UserApiService } from '../../services/user-api.service';
import { User } from '../../models/user';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  public constructor(
    private logger: LoggerService,
    private apiService: UserApiService
  ) {
    this.userProfile = new User();
  }

  public userProfile: User;
  public loading = true;

  public ngOnInit(): void {
    this.fetchProfile();
  }

  public fetchProfile(): void {
    try {
      this.loading = true;
      const url = `Userent/me`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url)).subscribe(
        result => {
          this.userProfile = result || new User();
          this.loading = false;
          this.logger.addResponseLog(url, result, `get Single Item`);
        },
        error => {
          this.loading = false;
          this.logger.addError(error, true);
        }
      );
    } catch (e) {
      this.loading = false;
      this.logger.addException(e, true);
    }
  }

  public fullName(): string {
    const name = `${this.userProfile.firstName || ''} ${this.userProfile.lastName || ''}`.trim();
    return name || this.userProfile.friendlyName || this.userProfile.userName || 'User';
  }

  public initials(): string {
    const first = (this.userProfile.firstName || this.userProfile.userName || 'U').charAt(0);
    const last = (this.userProfile.lastName || '').charAt(0);
    return `${first}${last}`.toUpperCase();
  }

  public roles(): string {
    const raw: any = this.userProfile.roleIds;
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map((role: string) => String(role).replace('_Rolestore', '').replace('_', ' ')).join(', ');
    }
    return this.userProfile.userType || 'Operator';
  }

  public safe(value: any, fallback: string = 'Not set'): string {
    if (value === null || value === undefined || value === '') {
      return fallback;
    }
    return String(value);
  }
}
