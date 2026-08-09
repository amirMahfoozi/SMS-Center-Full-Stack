import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserApiService } from '../../services/user-api.service';
import { UserProfile } from '../../models/user-profile';
import { DatePipe } from '@angular/common';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '<user-link>',
  templateUrl: './user-link.component.html',
  styleUrls: ['./user-link.component.css'],
  providers: [DatePipe]
})
export class UserLinkComponent implements OnInit {

  constructor(public logger: LoggerService,
    public apiService: UserApiService,
    public datePipe: DatePipe,
    private router: Router
  ) {
    this.thisUser = new UserProfile('', [], '', '', '', '', datePipe);
  }

  public userProfile: string = `userprofile`;
  public helpCenter: string = `helpCenter`;
  public loading: boolean = true;
  public thisUser: UserProfile;
  public roleLabel: string = '';

  public ngOnInit() {
    try {
      this.loading = true;

      let url = `Userent/me`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.loading = false;
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Single Item`);

            if (result == null) {
              this.logger.addWarning('errorMessage.NotRecievedUserInfo', false);
              this.loading = false;
              return;
            }
            this.thisUser = new UserProfile(result.id,
              result.roleIds,
              result.firstName,
              result.lastName,
              result.userName,
              result.imageurl,
              this.datePipe
            );
            this.roleLabel = this.resolveRoleLabel(result.roleIds || []);
            this.loading = false;
          },
          error => {
            this.logger.addError(error, true);
            this.loading = false;
          }
        );
    } catch (error) {
      this.logger.addException(error, true);
      this.loading = false;
    }
  }

  public logout(): void {
    localStorage.removeItem('id_token');
    localStorage.removeItem('userId');
    localStorage.removeItem('roleIds');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userName');
    this.router.navigate(['/login']);
  }

  private resolveRoleLabel(roleIds: string[]): string {
    if (roleIds.indexOf('ADMIN_Rolestore') >= 0) {
      return 'Administrator';
    }
    if (roleIds.indexOf('OPERATOR_Rolestore') >= 0) {
      return 'Operator';
    }
    if (roleIds.indexOf('PARTNER_Rolestore') >= 0) {
      return 'Partner';
    }
    return roleIds.length > 0 ? roleIds.join(', ') : 'User';
  }
}
