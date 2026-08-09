import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserApiService } from 'src/app/dashboard/services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { TourService } from 'src/app/services/tour.service';

@Component({
  selector: '.app-dashboard-layout.layout-wrapper.layout-content-navbar',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css']
})

export class DashboardLayoutComponent implements OnInit {

  public isDarkMode: boolean;

  public isAdmin: boolean;

  public sumBalance: number = 0;
  public sumCredit: number = 0;

  constructor(
    public tourService: TourService
    ,private apiService: UserApiService
    ,private logger: LoggerService
    , private router: Router
  ) {
    if (document.getElementsByClassName('dark-style').length > 0) {
      this.isDarkMode = true;
    } else {
      this.isDarkMode = false;
    }
    this.isAdmin = false;
  }

  public ngOnInit(): void {
    this.getCredit();
    var isAdminStorage: any = localStorage.getItem('isAdmin');
    if (isAdminStorage == null) {
      this.router.navigate([""]);
      return;
    }

    if (isAdminStorage != "true" && isAdminStorage != "false") {
      this.router.navigate([""]);
    }

    this.isAdmin = (localStorage.getItem('isAdmin') == "true");

  }

  public getCredit(): void {

    try {
      let urlAccount = `Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(urlAccount))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(urlAccount))
        .subscribe(
          result => {
            this.logger.addResponseLog(urlAccount, result, `Get All`);
            for (let index = 0; index < result.length; index++) {
              const element = result[index];
              if (element.prepaid) {
                this.sumBalance += element.clientCredit;
              }
              else {
                this.sumCredit += element.clientCredit;
              }
            }
          },
          error => {
            this.logger.addError(error,true);
          },
          () => {
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
    }

  }
  public startTour() {
    this.tourService.startTour();
  }
  
}
