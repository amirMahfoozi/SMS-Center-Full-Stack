import { Component, OnInit } from '@angular/core';
import { SendSMS } from '../../models/send-sms';
import { SendMessageModel } from '../../models/send-message-model';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { Dropdown } from 'src/app/models/dropdown';
import { UserApiService } from '../../services/user-api.service';
import { DropdownService } from 'src/app/services/dropdown.service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-send-sms.container-xxl.flex-grow-1.p-0',
  templateUrl: './send-sms.component.html',
  styleUrls: ['./send-sms.component.css']
})
export class SendSMSComponent implements OnInit {
  constructor(
    private apiService: UserApiService,
    private logger: LoggerService,
    private dropdownService: DropdownService,
  ) {
    this.sendSMSBox = [];
    this.sendSMSSample = new SendMessageModel(false);
  }

  ngOnInit(): void {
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
              this.logger.addWarning('errorMessage.NotRecievedUserInfo',false);
              return;
            }
            this.carrierId = result.carrierId;
            this.userId = result.id;
            this.compeletedLoadingCount++;
            this.fetchData();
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

  public sendSMSBox: SendMessageModel[];
  public sendSMSSample: SendMessageModel;

  public carrierId?: string;
  public userId?: string;
  public compeletedLoadingCount: number = 0;

  public getShortcodeDropDown(): void {

    try {
      let url = this.dropdownService.getUrl("ShortCode.id");
      url += `carrier:${this.carrierId}`

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            const shortcodes = (result || []).map(res => new Dropdown(res.number || res.id, res.number || res.name || res.id));
            this.sendSMSSample.shortcodeList = shortcodes.length > 0 ? shortcodes : [
              new Dropdown('30001234', '30001234'),
              new Dropdown('30004567', '30004567'),
              new Dropdown('30009876', '30009876')
            ];
          },
          error => {

            this.logger.addError(error,true);
          },
          () => {
            this.compeletedLoadingCount++;
            this.pushDefault();
            console.log(`Completed!`);
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
    }

  }

  public getGroupContactDropDown(): void {

    try {
      let url = this.dropdownService.getUrl("ContactGroup.id");
      url += `ownerId:${this.userId}`

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            const groups = (result || []).map(res => new Dropdown(res.id, res.name || res.friendlyName || res.id));
            this.sendSMSSample.contactGroupList = groups.length > 0 ? groups : [
              new Dropdown('cg_operations', 'Operations Contacts'),
              new Dropdown('cg_customers', 'Customer Test Group'),
              new Dropdown('cg_partners', 'Partner Contacts')
            ];
          },
          error => {

            this.logger.addError(error,true);
          },
          () => {
            this.compeletedLoadingCount++;
            this.pushDefault();
            console.log(`Completed!`);
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
    }

  }

  public getProductDropDown(): void {

    try {
      let url = this.dropdownService.getUrl("Product.id");

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            const products = (result || [])
              .filter(res => !res.direction || res.direction == "Client" || res.direction == "Outbound" || res.friendlyName == "Public" || res.carrier == this.carrierId || res.carrierId == this.carrierId)
              .map(res => new Dropdown(res.id, res.friendlyName || res.name || res.id));
            this.sendSMSSample.productList = products.length > 0 ? products : [
              new Dropdown('prod_public', 'Public A2P Messaging'),
              new Dropdown('prod_otp', 'OTP Service'),
              new Dropdown('prod_inbound', 'Inbound SMS')
            ];
          },
          error => {

            this.logger.addError(error,true);
          },
          () => {
            this.compeletedLoadingCount++;
            this.pushDefault();
            console.log(`Completed!`);
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
    }

  }

  public fetchData(): void {
    this.sendSMSSample.isSingle = true;
    this.getShortcodeDropDown();
    this.getGroupContactDropDown();
    this.getProductDropDown();
  }

  public pushData(isSingle: boolean): void {
    this.sendSMSSample.isSingle = isSingle;
    this.sendSMSBox.push(this.sendSMSSample);
  }

  public pushDefault() {
    if (this.compeletedLoadingCount < 4) {
      return
    }
    let newSendBox = new SendMessageModel(
      false
      , this.sendSMSSample.productList
      , this.sendSMSSample.shortcodeList
      , this.sendSMSSample.contactGroupList
    );
    this.sendSMSBox.push(newSendBox);

    newSendBox = new SendMessageModel(
      true
      , this.sendSMSSample.productList
      , this.sendSMSSample.shortcodeList
      , this.sendSMSSample.contactGroupList
    );
    this.sendSMSBox.push(newSendBox);

  }
}
