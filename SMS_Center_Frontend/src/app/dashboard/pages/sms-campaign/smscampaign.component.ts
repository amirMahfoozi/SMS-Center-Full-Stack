import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';
import { NgbModal, NgbPopover } from '@ng-bootstrap/ng-bootstrap';
import { ExcleData, ExcleFinalData } from '../../models/excle-data';
import { DataImportReport } from '../../models/data-import-report';
import { DropdownService } from 'src/app/services/dropdown.service';
import { TableComponent } from '../../components/table/table.component';
import { CampaignMappingModel } from '../../models/campaign-mapping-model';
import { SMSCampaignModel } from '../../models/SMS-Campaign-Model';

@Component({
  selector: '.app-smscampaign.container-xxl.flex-grow-1.p-0',
  templateUrl: './smscampaign.component.html',
  styleUrls: ['./smscampaign.component.css']
})

export class SMSCampaignComponent {
  public constructor(
    private logger: LoggerService,
    private modalService: NgbModal,
    private apiService: UserApiService,
    private dropDownService: DropdownService
  ) {

    this.destinationTable = '';
    this.pageConfig = new PageConfig();
    this.excleFinalData = new ExcleFinalData();
    this.pageConfig.url = 'SmsCampaign';
    this.destinationColumn = [];
    this.finalReport = new DataImportReport();
    this.userParameter = [];
    this.userParameter.push(new CampaignMappingModel("", ""));
    this.EmailAddress = '';
    this.EmailAddressValidation = '';
    this.campaignDeScr = '';
    this.senderName = '';
    this.messageTosEnd = '';
    this.resultJson=new SMSCampaignModel();
  }
  public loading: boolean = false;
  public level: number = 1;
  public excleData!: ExcleData;
  public destinationTable: string;
  public excleFinalData: ExcleFinalData;
  public finalReport: DataImportReport;
  public destinationColumn: any[];
  public shortCodeList: any;
  public tags: any;
  public resultJson: SMSCampaignModel ;
  public nextLabel: string = `Next`;
  public EmailAddress: string;
  public EmailAddressValidation: string;
  
  public campaignType: any;
  public campaignDeScr: string;
  public finishDate: any;
  public sourceAddr: any;
  public messageTosEnd: string;
  public filePath: any;
  public aleRteMails: any;
  public tagIds: any;
  public senderName: string;

  @ViewChild('datePicker') public popoverDataPicker!: NgbPopover;
  public campaignTypeList: any[] = [];


  public messageText: string = ``;

  public userParameter: CampaignMappingModel[];

  @ViewChild('AddNewCampaing') public modalNewCampaing!: NgbModal;
  public pageConfig: PageConfig;

  @ViewChild(TableComponent) table!:TableComponent;

  public checkAdd() {
    if(this.level == 5){
      this.table.getData();
      this.level = 1;
      this.nextLabel = `Next`;
    }
    this.openModal(this.modalNewCampaing);
  }

  public openModal(content: any) {
    try {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'xl' }).result.then((result) => {
        if (result == 'Save click') {
          
        }

      }, (reason) => {
      });
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public add() {
    this.userParameter.push(new CampaignMappingModel("", ""))
  }

  public remove(index) {
    this.userParameter.splice(index,1)
  }

  public getdatabackend() {

    try {
      this.loading = true;

      let url = `ShortCode`

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.shortCodeList = result['content'];
            
            //TODO: Your code must be here
            this.loading = false;
          },
          error => {
            this.logger.addError(error, true);
            this.loading = false;
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
      this.loading = false;
    }

  }

  public nextlevel() {

    if (this.level <= 4) {
      this.level = this.level + 1
    }

    if (this.level == 3) {
      this.getdatabackend();
      this.campaignTypeList = this.dropDownService.getEnum('SmsCampaignTypeEnum');
    }
    if (this.level == 4) {
      this.gettags();
      this.nextLabel = `Finish`;
      this.EmailAddressValidation = '';
    }
    if(this.level == 5){
      if (this.EmailAddressValidation == '') {
        
        this.sendBackend();
      }

    }
  }

  changeMonth(val: string) {
    if (this.popoverDataPicker.isOpen()) {
      this.popoverDataPicker.close();
    }
  }

  public gettags() {
    try {
      this.loading = true;

      let url = `Tagent`

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.tags = result['content'];
            this.loading = false;
          },
          error => {
            this.logger.addError(error, true);
            this.loading = false;
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
      this.loading = false;
    }

  }

  public checkEmailValidation() {
    if (this.EmailAddress != null || this.EmailAddress != '') {
      var emails = this.EmailAddress.split('\n');

      var validationState=true;
      for (let index = 0; index < emails.length; index++) {
        const element = emails[index];

        const expression: RegExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        if (element=='') {
          continue;
        }
        if (!expression.test(element)) {
          this.EmailAddressValidation = 'فرمت ایمیل صحیح نیست ';
          validationState=false
        }
      }

      if (validationState) {
        this.EmailAddressValidation='';
      }
    }
  }

  public sendBackend() {
    this.resultJson.aleRteMails.push(this.EmailAddress);
    // this.logger.addInfo(this.resultJson,true);
    this.apiService.postItem(new ApiRequestModel(this.pageConfig.url, this.resultJson))
          .subscribe(
            result => {
              this.checkAdd();
              this.modalService.dismissAll('Saved');
            },
            error => {
              this.logger.addError(error, true);
            },
            () => {
              console.log(`Completed!`);
            }
          );
  }
}
