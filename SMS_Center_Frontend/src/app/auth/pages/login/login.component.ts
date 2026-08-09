import { Component } from '@angular/core';
import * as Models from "../../models/login";
import * as Interfaces from "../../interfaces/login";
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
import { LoginResponse } from "../../interfaces/login-response";
import * as Setting from '../../../../assets/settings.json';
import { LoggerService } from "src/app/services/logger.service";
import { UserApiService } from "src/app/dashboard/services/user-api.service";
import { ApiRequestModel } from "src/app/models/api-request-model";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: [
    './login.component.css'
  ]
})


export class LoginComponent {
  translate: any;
  cookieService: any;

  public constructor(
    private loginService: LoginService,
    public logger: LoggerService,
    private apiService: UserApiService,
    private router: Router
  ) {
    this.submitted = false;
    localStorage.removeItem('id_token');
    localStorage.removeItem('userId');
    localStorage.removeItem('roleIds');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userName');
    this.login = new Models.Login();
    this.passwordIsShow = `password`;
  }

  public passwordIsShow: string;
  public submitted: boolean;
  public login: Interfaces.Login;
  public loginResponse?: LoginResponse;

  public thisCulture: any;
  public data: any = Setting;

   public onSubmit(): void {
    this.submitted = true;

    this.loginService.getToken(this.login)
      .subscribe(
        result => {
          if (result.token == `UNAUTHORIZED`) {
            this.logger.addError('ErrorMessage.WrongUsernamePassword', false)
            this.logger.addLog(JSON.stringify(result), 4);
          } else {
            this.loginResponse = result;
            localStorage.setItem('id_token', this.loginResponse.token);
            this.GetMe();
          }
        },
        error => {
          if (error.status == 500 && error.error.status == 500) {
            this.logger.addError('ErrorMessage.WrongUsernamePassword', false)
            this.logger.addLog(JSON.stringify(error), 4);
          } else {
            this.logger.addError(error, true);

          }
          this.submitted = false;
        },
        () => {
          console.log(`Completed!`);
        }
      );
  }

  public GetMe() {
    try {

      let url = `Userent/me`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Single Item`);

            if (result == null) {
              this.logger.addWarning("errorMessage.NotRecievedUserInfo", false);
              return;
            }

            localStorage.setItem('userId', result.id);
            localStorage.setItem('roleIds', result.roleIds);
            localStorage.setItem('userName', result.userName);

            var foundedAdminRole = result.roleIds
              .filter(current => current == `ADMIN_Rolestore`);

            if (foundedAdminRole.length > 0) {
              localStorage.setItem('isAdmin', "true");
            } else {
              localStorage.setItem('isAdmin', "false");
            }

            this.router.navigate(["home"]);
            this.submitted = false;
          },
          error => {
            this.logger.addError(error, true);
            this.submitted = false;

          },
          () => {
          }
        );
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public changeCulture(language: string) {
    this.translate.use(language);
    this.thisCulture = this.data.culture.filter(
      current => current.shorCode === language)[0];

    var htmlTag = document.getElementsByTagName("html")[0];
    if (this.thisCulture.IsRightToLeft) {
      htmlTag.setAttribute('dir', 'rtl');
    } else {
      htmlTag.setAttribute('dir', 'ltr');
    }
    this.cookieService.set('Culture', this.thisCulture.languageCultureName);
  }

  public changePasswordState() {
    if (this.passwordIsShow == `password`) {
      this.passwordIsShow = `text`;
    } else {
      this.passwordIsShow = `password`;
    }
  }
}

