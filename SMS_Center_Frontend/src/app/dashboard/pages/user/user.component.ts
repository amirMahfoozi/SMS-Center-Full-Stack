import { Component, OnInit, ViewChild } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { Field } from '../../models/entity-defin';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserApiService } from '../../services/user-api.service';
import { TableComponent } from '../../components/table/table.component';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-user.container-xxl.flex-grow-1.p-0',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
})

export class UserComponent implements OnInit {
  public constructor(private modalService: NgbModal
    , private logger: LoggerService
    , private apiService: UserApiService) {

    this.pageConfig = new PageConfig();
    this.pageConfig.tableButton.tableTopAction = [
      { name: 'Userent.activate', url: 'activate', icon: 'bx bx-check-shield', isApi: false },
      { name: 'Userent.ChangePassword', url: 'ChangePassword', icon: 'bx bx-lock-open', isApi: false },
    ];
    this.pageConfig.url = 'Userent';
    this.thisValue = [];

    this.changePasswordField = [];
    var fieldItem = new Field();
    fieldItem.friendlyName = 'Password';
    fieldItem.fieldName = 'Password';
    fieldItem.ismAndaTory = true;
    fieldItem.isInvalid = false;
    this.changePasswordField.push(fieldItem);
    var fieldItem2 = new Field();
    fieldItem2.friendlyName = 'ConfirmPassword';
    fieldItem2.fieldName = 'ConfirmPassword';
    fieldItem2.ismAndaTory = true;
    fieldItem2.isInvalid = false;
    this.changePasswordField.push(fieldItem2);
  }

  @ViewChild('UserChangePassword') activateModal: any;

  @ViewChild(TableComponent) child !: any;

  public pageConfig: PageConfig;

  public thisValue: any[];

  public parentMsg?: string;

  public closeResult?: string;

  public modalConfirm: boolean = false;

  public actionCompeleted: boolean = false;

  public changePasswordField: Field[];

  public ngOnInit(): void {

  }

  public getParentMethod(): any {
    return {
      callParentMethod: (item: string[], action: string) => {
        this.thisValue = item;
        if (action == 'activate') {
          this.modalConfirm = true;
        }
        if (action == 'ChangePassword') {
          this.changepassOpenModal();
        }
      }
    }
  }

  public changepassOpenModal() {
    try {
      this.modalService.open(this.activateModal, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
        if (result == 'Save click') {
          this.changePassword();
        }
        this.closeResult = `Closed with: ${result}`;

      }, (reason) => {
        this.closeResult = `Dismissed ${reason}`;
      });
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public changePassword(){
    try {
      let url = `${this.pageConfig.url}/${this.thisValue[0]}`;
      let json = {};
      json['password'] = this.changePasswordField[0].defValue;
      this.apiService.patchItem(new ApiRequestModel(url,json))
        .subscribe(
          result => {
            this.logger.addResponseLog(
              url,
               result, 
               `patch Item`);
            this.actionCompeleted = true;
            this.child.getData();
          },
          error => {
            this.logger.addError(error,true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }
  }

  public activeEvent(childAction: boolean) {
    this.modalConfirm = false;
    if (childAction) {
      this.activate();
    }
  }

  public activate() {
    try {
      let url = `${this.pageConfig.url}/${this.thisValue[0]}`;
      let json = {};
      json['active'] = !this.thisValue[14];
      this.apiService.patchItem(new ApiRequestModel(url,json))
        .subscribe(
          result => {
            this.logger.addResponseLog(
              url,
               result, 
               `patch Item`);
            this.actionCompeleted = true;
            this.child.getData();
          },
          error => {
            this.logger.addError(error,true);
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }
  }

  public checkValidation(index: number) {
    try {
      const element = this.changePasswordField[index];
      // let exactMatch = new RegExp(`^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%?&])[A-Za-z\d$@$!%?&]{8,}$\\b`);
      // if (element.defValue.match(exactMatch) == null) {
      //   element.message = `فرمت پسورد رعایت نشده است.`;
      //   element.isInvalid = true;
      // }

      if (this.changePasswordField[1].defValue != this.changePasswordField[0].defValue) {
        this.changePasswordField[1].message = `رمز عبور و تکرار آن برابر نیستند.`;
        this.changePasswordField[1].isInvalid = true;
      }
      else {
        this.changePasswordField[1].message = '';
        this.changePasswordField[1].isInvalid = false;
      }

    } catch (error) {
      this.logger.addException(error,true);
    }
  }
}

