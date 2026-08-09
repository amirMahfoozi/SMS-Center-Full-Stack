import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { UserApiService } from '../../services/user-api.service';

@Component({
  selector: '.app-user-account-setting.container-xxl.flex-grow-1.p-0',
  templateUrl: './user-account-setting.component.html',
  styleUrls: ['./user-account-setting.component.css']
})
export class UserAccountSettingComponent implements OnInit {
  public loading = true;
  public saving = false;
  public saved = false;
  public errorMessage = '';
  public user: any = {};

  public constructor(
    private apiService: UserApiService,
    private logger: LoggerService
  ) { }

  public ngOnInit(): void {
    this.fetchUser();
  }

  public fetchUser(): void {
    try {
      this.loading = true;
      const url = 'Userent/me';
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url)).subscribe(
        result => {
          this.user = {
            ...result,
            firstName: result?.firstName || 'Admin',
            lastName: result?.lastName || 'User',
            lang: result?.lang || 'English',
            timeOffset: result?.timeOffset || 'UTC +03:30',
            sendalArm: !!result?.sendalArm,
            sendInvoice: !!result?.sendInvoice,
            sendRateChange: !!result?.sendRateChange
          };
          this.loading = false;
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

  public save(): void {
    if (!this.user?.id) {
      return;
    }
    this.saving = true;
    this.saved = false;
    this.errorMessage = '';

    const payload = {
      firstName: this.user.firstName,
      lastName: this.user.lastName,
      email: this.user.email,
      mobilePhone: this.user.mobilePhone,
      phone: this.user.phone,
      companyName: this.user.companyName,
      brandName: this.user.brandName,
      position: this.user.position,
      address: this.user.address,
      zipCode: this.user.zipCode,
      lang: this.user.lang,
      timeOffset: this.user.timeOffset,
      birthday: this.user.birthday,
      sendalArm: this.user.sendalArm,
      sendInvoice: this.user.sendInvoice,
      sendRateChange: this.user.sendRateChange,
      emailVerified: this.user.emailVerified,
      phoneVerified: this.user.phoneVerified
    };

    const url = `Userent/${this.user.id}`;
    this.apiService.patchItem(new ApiRequestModel(url, payload)).subscribe(
      result => {
        this.user = { ...this.user, ...result };
        this.saved = true;
        this.saving = false;
      },
      error => {
        this.saving = false;
        this.errorMessage = 'Could not save account settings.';
        this.logger.addError(error, true);
      }
    );
  }

  public reset(): void {
    this.saved = false;
    this.fetchUser();
  }
}
