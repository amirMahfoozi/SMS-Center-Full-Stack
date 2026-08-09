import { Component } from '@angular/core';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '<app-alert>',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css']
})

export class AlertComponent {

  constructor(public logService: LoggerService) {
    this.dangerMessage = logService.getError();
    this.dangerJsonMessage = logService.getJsonError();
    this.infoMessage = logService.getInfo();
    this.infoJsonMessage = logService.getJsonInfo();
    this.warningMessage = logService.getWarning();
    this.warningJsonMessage = logService.getJsonWarning();
  }

  public dangerMessage: any[];
  public dangerJsonMessage: any[];
  public infoMessage: any[];
  public infoJsonMessage: any[];
  public warningMessage: any[];
  public warningJsonMessage: any[];

}
