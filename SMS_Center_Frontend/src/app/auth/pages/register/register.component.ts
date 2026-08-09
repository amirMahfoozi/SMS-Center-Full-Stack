import { Component, OnInit } from '@angular/core';
import { Register } from '../../models/register';
import { UserApiService } from 'src/app/dashboard/services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { ApiResponseTable } from 'src/app/dashboard/models/api-response-table';
import { Router } from '@angular/router';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-register.container-xxl',
  templateUrl: './register.component.html',
  styleUrls: [
    './register.component.css'
  ]
})

export class RegisterComponent implements OnInit {
  constructor(private apiService: UserApiService,
    private router: Router,
    private logger: LoggerService) {

    this.register = new Register();

  }


  public register: Register;
  public loading: boolean = false;
  public apiResponse!: ApiResponseTable;
  public validateMessage: string[] = [];


  ngOnInit() {

  }
  
  public checkFirstNameValidation() : boolean {
    this.register.FirstNameValidation = [];

    if (this.register.FirstName == '' || this.register.FirstName == null) {
      this.register.FirstNameValidation.push('فیلد نام اجباری است');
      return false;
    }
    return true;
  }

  public checkLastNameValidation() : boolean {
    this.register.LastNameValidation = [];

    if (this.register.LastName == '' || this.register.LastName == null) {
      this.register.LastNameValidation.push('فیلد نام خانوادگی اجباری است');
      return false;
    }
    return true;
  }

  public checkPasswordValidation(): boolean {

    this.register.PasswordValidation = [];

    if (this.register.Password == ''
      || this.register.Password == null
    ) {
      this.register.PasswordValidation.push(`فیلد رمزعبور اجباری است`);
      return false;
    }

    if (this.register.Password.length < 8
      || this.register.Password.length > 30) {
      this.register.PasswordValidation.push(`فیلد رمزعبور باید بین ۸ تا ۳۰ حرف باشد`)
      return false;
    }

    return true;
  }

  public checkEmailValidation(): boolean {

    this.register.EmailAddressValidation = [];

    if (this.register.EmailAddress == ''
      || this.register.EmailAddress == null
    ) {
      this.register.EmailAddressValidation.push('فیلد ایمیل اجباری است');
      return false;
    }

    const expression: RegExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!expression.test(this.register.EmailAddress)) {
      this.register.EmailAddressValidation.push('ُفرمت ایمیل صحیح نیست ');
      return false;
    }

    return true;
  }

  public checkPrivacyValidation(): boolean {
    this.register.ConfirmPrivacyValidation = [];
    if (!this.register.ConfirmPrivacy) {
      this.register.ConfirmPrivacyValidation.push(` قبول کردن سیاست ها اجباری است`);
      return false;
    }
    return true;
  }

  public checkAllValidation() {

    var firstnameValidate = this.checkFirstNameValidation();
    var lastnameValidate = this.checkLastNameValidation();
    var passwordValidate = this.checkPasswordValidation();
    var emailValidate = this.checkEmailValidation();
    var privacyValidate = this.checkPrivacyValidation();

    if ( !firstnameValidate
      || !lastnameValidate
      || !passwordValidate
      || !emailValidate
      || !privacyValidate) {
      return false;
    }
    return true;
  }

  public OnSubmit() {
    if (!this.checkAllValidation()) {
      return;
    }
    this.loading = true;
    try {
      var url = `reguser`;
      var newElement = {
        "firstName": this.register.FirstName,
        "lastName": this.register.LastName,
        "email": this.register.EmailAddress,
        "roleIds": [
          "95942bb8-150d-4be6-9d38-824abafa9aeb"
        ],
        "passwordHash": this.register.Password,
      };
      console.log(JSON.stringify(newElement));
      this.apiService.postWhitoutToken(new ApiRequestModel(url, newElement))
        .subscribe(
          result => {
            this.loading = false;
            this.router.navigateByUrl('/login');
          },
          error => {
            this.loading = false;
            this.validateMessage.push(error.error.text);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
      this.loading = false;
    }
  }

}
