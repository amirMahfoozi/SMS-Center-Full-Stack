import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { UserApiService } from '../../services/user-api.service';
import { UserTimeLine } from '../../models/user-time-line';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-user-time-line',
  templateUrl: './user-time-line.component.html',
  styleUrls: ['./user-time-line.component.css']
})
export class UserTimeLineComponent implements OnInit {
  constructor(
    public translateService: TranslateService
    , public apiService: UserApiService
    , public logger: LoggerService
  ) {
    this.apiResponse = new UserTimeLine();
  }

  public loading: boolean = false;

  public apiResponse: UserTimeLine;

  public userName!: string;

  public userIsAdmin: boolean = false;

  public ngOnInit(): void {
    this.checkUserent();

    this.checkProduct();
  }

  public checkUserent() {
    try {
      let url = `Userent/me`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            if (result == null || result == '') {
              this.logger.addWarning("asd", false);
              return;
            }

            this.userName = result.userName;

            const foundedAdminRole = Array.isArray(result.roleIds)
              ? result.roleIds.filter((current: string) => current == "ADMIN_Rolestore")
              : [];

            if (foundedAdminRole.length > 0) {
              this.userIsAdmin = true;
              this.checkSmsChannel();
              this.checkSmsPoi();
              this.checkContractCompany();
            }

            this.checkTagent();
            this.resolveCarrierStep(result);
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }



  private markCarrierMissing(): void {
    this.apiResponse.carrier.isRequierd = true;
    this.apiResponse.carrier.loading = false;
    this.apiResponse.carrier.isCompeleted = false;
    this.apiResponse.carrier.id = null;

    this.apiResponse.account.loading = false;
    this.apiResponse.account.isCompeleted = false;
    this.apiResponse.account.isRequierd = true;
    this.apiResponse.account.id = null;

    this.apiResponse.currency.loading = false;
    this.apiResponse.currency.isCompeleted = false;
    this.apiResponse.currency.isRequierd = true;
    this.apiResponse.currency.id = null;

    this.apiResponse.shortCode.loading = false;
    this.apiResponse.shortCode.isCompeleted = false;
    this.apiResponse.shortCode.isRequierd = true;
    this.apiResponse.shortCode.id = null;
  }

  private markCarrierCompleted(carrierId: string): void {
    this.apiResponse.carrier.isRequierd = true;
    this.apiResponse.carrier.loading = false;
    this.apiResponse.carrier.isCompeleted = true;
    this.apiResponse.carrier.id = carrierId;
    this.checkAccount();
    this.checkShortCode();
  }

  private resolveCarrierStep(user: any): void {
    if (!this.userIsAdmin) {
      if (user.carrierId && user.carrierId != '') {
        this.markCarrierCompleted(user.carrierId);
      } else {
        this.markCarrierMissing();
      }
      return;
    }

    const url = `Carrier?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
    if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
      return;
    }
    this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
      result => {
        if (result && result.length > 0) {
          this.markCarrierCompleted(result[0].id);
        } else {
          this.markCarrierMissing();
        }
      },
      error => {
        this.markCarrierMissing();
        this.logger.addError(error, true);
      }
    );
  }

  public checkAccount() {
    try {
      if (this.apiResponse.carrier.id == null) {
        this.apiResponse.account.isRequierd = true;
        this.apiResponse.account.loading = false;
        this.apiResponse.account.isCompeleted = false;

        this.apiResponse.currency.isRequierd = true;
        this.apiResponse.currency.loading = false;
        this.apiResponse.currency.isCompeleted = false;
        return;
      }
      let url = `Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=carrierId:${this.apiResponse.carrier.id}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.account.isRequierd = true;
            this.apiResponse.account.loading = false;
            this.apiResponse.account.isCompeleted = false;

            this.apiResponse.currency.isRequierd = true;
            this.apiResponse.currency.loading = false;
            this.apiResponse.currency.isCompeleted = false;

            if (result.length > 0) {
              this.apiResponse.account.isCompeleted = true;
              this.apiResponse.account.id = result[0].id;

              const currencyValue = result[0].currency || result[0].currencyId;
              if (currencyValue != null && currencyValue != '') {
                this.apiResponse.currency.isCompeleted = true;
                this.apiResponse.currency.id = currencyValue;
              }
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkShortCode() {
    try {
      let url = `ShortCode?orderBy=&direction=&page=0&size=1000&paginate=false&search=carrier:${this.apiResponse.carrier.id}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.shortCode.isRequierd = true;
            this.apiResponse.shortCode.loading = false;
            this.apiResponse.shortCode.isCompeleted = false;

            if (result.length > 0) {
              this.apiResponse.shortCode.isCompeleted = true;
              this.apiResponse.shortCode.id = result[0].id;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkProduct() {
    try {
      let url = `Product?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.product.isRequierd = true;
            this.apiResponse.product.loading = false;
            if (result.length > 0) {
              this.apiResponse.product.isCompeleted = true;
            } else {
              this.apiResponse.product.isCompeleted = false;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkTagent() {
    try {
      let url = `Tagent?orderBy=&direction=&page=0&size=1000&paginate=false&search=ownerId~${this.userName}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.tag.isRequierd = false;
            this.apiResponse.tag.loading = false;
            if (result.length > 0) {
              this.apiResponse.tag.isCompeleted = true;
            } else {
              this.apiResponse.tag.isCompeleted = false;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkSmsChannel() {
    try {
      let url = `SmsChannel?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.smsChannel.isRequierd = true;
            this.apiResponse.smsChannel.loading = false;
            if (result.length > 0) {
              this.apiResponse.smsChannel.isCompeleted = true;
            } else {
              this.apiResponse.smsChannel.isCompeleted = false;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkSmsPoi() {
    try {
      let url = `SmsPoi?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.smsPOI.isRequierd = false;
            this.apiResponse.smsPOI.loading = false;
            if (result.length > 0) {
              this.apiResponse.smsPOI.isCompeleted = true;
            } else {
              this.apiResponse.smsPOI.isCompeleted = false;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`, false);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public checkContractCompany() {
    try {
      let url = `ContractCompany?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.apiResponse.ContractCompany.isRequierd = false;
            this.apiResponse.ContractCompany.loading = false;
            if (result.length > 0) {
              this.apiResponse.ContractCompany.isCompeleted = true;
            } else {
              this.apiResponse.ContractCompany.isCompeleted = false;
            }
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }
}
