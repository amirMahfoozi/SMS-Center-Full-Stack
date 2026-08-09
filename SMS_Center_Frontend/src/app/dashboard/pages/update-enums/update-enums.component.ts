import { Component, OnInit } from '@angular/core';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-update-enums',
  templateUrl: './update-enums.component.html',
  styleUrls: ['./update-enums.component.css']
})
export class UpdateEnumsComponent implements OnInit {

  constructor(
    private apiService:UserApiService
    ,private logger:LoggerService) {
    this.EnumsList = [];
  }

  public EnumsList: any[];

  ngOnInit(): void {
    try {
      this.apiService.getWitoutPage(new ApiRequestModel(`Entitydefin?orderBy=&direction=&page=0&size=1000&paginate=false&search=`))
      .subscribe(
        result => {
          this.logger.addResponseLog(
            `Entitydefin?orderBy=&direction=&page=0&size=1000&paginate=false&search=`,
             result, 
             `Get Entity`);

             this.EnumsList=result
             .filter(current=>current.name.indexOf('Enum')>=0);
        },
        error => {
          this.logger.addError(error,true);
        },
        () => {
        }
      );
    } catch (error) {
      
    }
  }

  copyMessage(){
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = JSON.stringify(this.EnumsList);
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
  }
}
