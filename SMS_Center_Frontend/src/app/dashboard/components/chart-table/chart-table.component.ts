// #region Import
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import * as Interfaces from '../../interfaces/table';
import { TableBody } from '../../models/table-body';
import {
  NgbModal,
  ModalDismissReasons,
  NgbOffcanvas,
} from '@ng-bootstrap/ng-bootstrap';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { TableData } from '../../models/table-data';
import { TableButton } from '../../models/table-button';
import { PageConfig } from '../../models/editable-global';
import { Field } from '../../models/entity-defin';
import { UserApiService } from '../../services/user-api.service';
import { TranslateService } from '@ngx-translate/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { TablePaging } from '../../models/table-paging';
import * as ChartData from '../../../../assets/dashboard/ChartData.json';
import { LoggerService } from 'src/app/services/logger.service';


@Component({
  selector: 'app-chart-table',
  templateUrl: './chart-table.component.html',
  styleUrls: ['./chart-table.component.css']
})

export class ChartTableComponent implements OnInit {
  // #region Constractor
  public constructor(
    private logger: LoggerService,
    private modalService: NgbModal,
    private apiService: UserApiService,
    public translateService: TranslateService
  ) {
    this.showBodyNumber = [];
    this.backendRequest = new ApiSearchRequestTable();
    this.thisValue = [];
    this.tableData = new TableData();
    this.detailsModel = [];
    this.detailsModelTop = [];
    this.detailsModelMiddle = [];
    this.detailsModelbotton = [];
    this.loading = true;
  }
  // #endregion Constractor


  // #region Signicher
  @Input() pageConfig!: PageConfig;

  @Input() tableData!: Interfaces.TableData;

  @Input() hideColumn!: string[];

  @Input() loading!: boolean;

  @Input() direction!: string;
  @Output() directionChange = new EventEmitter<string>();

  @ViewChild('closePopover') closePopover!: HTMLElement;

  @Output("load") load: EventEmitter<any> = new EventEmitter();

  @Output("searchData") searchData: EventEmitter<any> = new EventEmitter();
  @Input() searchKey!: string;
  @Output() searchKeyChange = new EventEmitter<any>();
  @Input() searchValue!: string;
  @Output() searchValueChange = new EventEmitter<any>();

  @Output() changeTimeChartChange = new EventEmitter<any>();
  @Output() changeDataChange = new EventEmitter<any>();

  // #endregion Signicher

  // #region Property

  public actionCompeleted: boolean = false;

  public showBodyNumber!: number[];

  public backendRequest: ApiSearchRequestTable;

  public closeResult!: string;

  // public tableData!: Interfaces.TableData;

  // public tableState: number = -1;

  public thisValue: Field[];

  public checkAllProp: boolean = true;

  public modalTitle: string = 'افزودن';

  public modalIsAdd: boolean = true;

  public modalDeleteConfirm: boolean = false;

  public deleteSelectedItem?: any;

  public submitted: boolean = true;

  public dropDownCount: number = 0;

  public shakeFrom: boolean = false;

  public detailsModelTop: Field[];
  public detailsModelMiddle: Field[];
  public detailsModelbotton: Field[];
  public detailsModel: Field[];
  public chartData: any = ChartData;

  // #endregion Property

  // #region ngOnInit
  ngOnInit(): void {
    this.checkRequiredFields(this.pageConfig.url);
    // this.tableData = this.tableDataImport;
  }
  // #endregion ngOnInit

  // #region Check Input
  checkRequiredFields(input) {
    if (input === null || input === undefined || input === '') {
      this.logger.addWarning("Attribute 'url' is required",false);
      throw new Error("Attribute 'url' is required");
    }
  }
  // #endregion Check Input

  // #region Search and sort and refresh
  public search(popover: any) {
    if (popover == null) {
      return;
    }
    popover.close();
    this.searchKeyChange.emit(this.searchKey);
    this.searchValueChange.emit("\"" + this.searchValue + "\"");
    this.searchData.emit();
    this.searchKey = '';
    this.searchValue = '';
    this.searchKeyChange.emit(this.searchKey);
    this.searchValueChange.emit(this.searchValue);
  }


  public changeSorting() {
    if (this.direction == "desc") {
      this.direction = "asc";
    }
    else {
      this.direction = "desc";
    }
    this.directionChange.emit(this.direction);
    this.load.emit();
  }

  public refreshData() {
    this.load.emit();
  }

  public cancelSearch(popover: any) {
    if (popover == null) {
      return;
    }
    this.searchKey = '';
    this.searchValue = '';
    this.searchKeyChange.emit(this.searchKey);
    this.searchValueChange.emit(this.searchValue);
    popover.close();
    this.load.emit();
  }
    // #endregion Paging

  // #region Column Filter
  public openModal(content: any, size: string) {
    try {
      this.modalService
        .open(content, { size: size, ariaLabelledBy: 'modal-basic-title' })
        .result.then(
          (result) => {
            if (result == 'Save click') {
              this.confirmSelectModal();
            }
            this.closeResult = `Closed with: ${result}`;
          },
          (reason) => {
            this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
          }
        );
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public checkAll() {
    this.checkAllProp = !this.checkAllProp;
    for (let index = 0; index < this.tableData.tableHeader.length; index++) {
      this.tableData.tableHeader[index].hide = this.checkAllProp;
    }
  }

  public confirmSelectModal() {
    try {
      this.tableData.tableShowHeader = [];
      this.tableData.tableShowBody = [];
      for (let row = 0; row < this.tableData.tableBody.length; row++) {
        var thisItem = new TableBody(this.tableData.tableBody[row].id);
        thisItem.rowNum = row + 1;

        for (
          let column = 0;
          column < this.tableData.tableHeader.length;
          column++
        ) {
          if (!this.tableData.tableHeader[column].hide) {
            thisItem.data.push(this.tableData.tableBody[row].data[column]);
            if (row == 0) {
              this.tableData.tableShowHeader.push(
                this.tableData.tableHeader[column]
              );
            }
          }
        }

        this.tableData.tableShowBody.push(thisItem);
      }
    } catch (e) {
      this.logger.addException(e,true);
    }
  }

  public getDismissReason(reason: any): string {
    try {
      if (reason === ModalDismissReasons.ESC) {
        return 'by pressing ESC';
      } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
        return 'by clicking on a backdrop';
      } else {
        return `with: ${reason}`;
      }
    } catch (error) {
      this.logger.addException(error,true);
      return `with: ${reason}`;
    }
  }
  // #endregion Column Filter

  // #region Call Parent
  @Input() parentApi!: any;

  callParent(element: string[], action: string) {
    this.parentApi.callParentMethod(element, action);
  }
  // #endregion Call Parent

  public openDatePicker(item: Field) {
    if (item.isOpenCalender == null) {
      item.isOpenCalender = true;
    }
    item.isOpenCalender = !item.isOpenCalender;
  }

  public getDetails(content: any, id: string) {
    try {
      let url = `SmsPart?orderBy=&direction=&page=1&size=10&paginate=false&search=internalId:${id}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url)).subscribe(
        (result) => {
          for (let index = 0; index < this.detailsModel.length; index++) {
            const element = this.detailsModel[index];
            element.defValue = result[0][element.fieldName];

            if (element.fieldDatatype == 'Boolean') {
              element.defValue = false;
            }
          }

          this.detailsModelTop = this.detailsModel.filter(
            (current) =>
              current.isPrivate == false &&
              current.fieldDatatype == 'Integer' &&
              current.defValue != '' &&
              current.defValue != null
          );

          this.detailsModelMiddle = this.detailsModel.filter(
            (current) =>
              current.isPrivate == false &&
              current.fieldDatatype == 'String' &&
              current.defValue != '' &&
              current.defValue != null
          );

          this.detailsModelbotton = this.detailsModel.filter(
            (current) =>
              current.isPrivate == false &&
              current.fieldDatatype == 'Boolean' &&
              current.defValue != null
          );
        },
        (error) => {
          this.logger.addError(error,true);
        },
        () => { }
      );
    } catch (e) {
      this.logger.addException(e,true);
    }
    this.openModal(content, 'xl');
  }
  public changeTimeChart(newTiming: string) {
    this.changeTimeChartChange.emit(newTiming);
  }

  public changeData(data: string) {
    this.changeDataChange.emit(data);
  }
}
