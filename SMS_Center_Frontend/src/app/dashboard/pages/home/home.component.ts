import { Component, OnInit } from '@angular/core';
import { TourService } from 'src/app/services/tour.service';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { HttpClient } from '@angular/common/http';
import ModifyMenu from 'src/assets/json/Menu/ModifyMenu.json';

@Component({
  selector: '.app-home.container-xxl flex-grow-1 container-p',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(
    private tourService: TourService
    , private apiService: UserApiService
    , private logger: LoggerService
    , private http: HttpClient
  ) {
    tourService.setTour(`home`);
  }

  public loadingCartable: boolean = true;

  public showUpdateMenuButton: boolean = false;
  public updateMenuCount: number = 0;
  public menuCount: number = 0;

  public cartableCount: number = 0;

  public loadingNotification: boolean = true;

  public NotificationCount: number = 0;

  public ngOnInit(): void {
    this.fetchPaymentReport();
    this.fetchNotifications();
  }

  

  public fetchPaymentReport() {
    try {
      this.loadingCartable = true;

      let url = `Payments?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.cartableCount += result.length;
            this.fetchInvoiceReport();
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public fetchInvoiceReport() {
    try {
      this.loadingCartable = true;

      let url = `Invoice?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.cartableCount += result.length;
            this.loadingCartable = false;
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public fetchNotifications() {
    try {
      this.loadingNotification = true;

      let url = `Notifications?orderBy=&direction=&page=&size=&paginate=false&search=`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.NotificationCount += result.length;
            this.loadingNotification = false;
          },
          error => {

            this.logger.addError(error, true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public updateMenu() {
    try {
      this.loadingCartable = true;

      if (ModifyMenu == null) {
        this.logger.addError("cannot find json file", false);
        this.loadingCartable = false;
        return;
      }
      this.menuCount = ModifyMenu.length;
      for (let index = 0; index < ModifyMenu.length; index++) {
        const element = ModifyMenu[index];

        const backentJson = {};

        backentJson['roleName']=element.roleName;
        const editUrl = `MenuModel/${element['id']}`
        this.apiService.patchItem(new ApiRequestModel(editUrl, backentJson))
          .subscribe(
            result => {
              this.updateMenuCount++;

              if (this.updateMenuCount == this.menuCount) {
                this.loadingCartable = false;
              }
            },
            error => {
              this.logger.addError(error, true);
            },
            () => {
              console.log(`Completed!`);
            }
          );
      }
    } catch (error) {
      this.logger.addException(error, true);
    }
  }
}
