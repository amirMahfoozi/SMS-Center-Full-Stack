// #region Import
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import * as Interfaces from '../../interfaces/table';
import { TableBody } from '../../models/table-body';
import { NgbModal, ModalDismissReasons, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { ApiResponseTable } from '../../models/api-response-table';
import { TableData } from '../../models/table-data';
import { TableButton } from '../../models/table-button';
import { PageConfig } from '../../models/editable-global';
import { Field } from '../../models/entity-defin';
import { UserApiService } from '../../services/user-api.service';
import { TranslateService } from '@ngx-translate/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { TablePaging } from '../../models/table-paging';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
// #endregion Import

export class ReportComponent {
  // #region Constractor
  public constructor(private logger: LoggerService
    , private modalService: NgbModal
    , private apiService: UserApiService
    , public translateService: TranslateService
  ) {
    this.showBodyNumber = [];
    this.backendRequest = new ApiSearchRequestTable;
    this.thisValue = [];
    this.tableData = new TableData();
    this.detailsModel = [];
    this.detailsModelTop = [];
    this.detailsModelMiddle = [];
    this.detailsModelbotton = [];
    this.getDetailError = [];
  }
  // #endregion Constractor

  // #region Signicher
  @Input() pageConfig!: PageConfig;

  @Input() hideColumn!: string[];

  @ViewChild('closePopover') closePopover!: HTMLElement;
  // #endregion Signicher

  // #region Property
  public apiResponse!: ApiResponseTable;

  public loading: boolean = true;

  public searchValue: string = '';

  public searchKey: string = '';

  public actionCompeleted: boolean = false;

  public showBodyNumber!: number[];

  public backendRequest: ApiSearchRequestTable;

  public closeResult!: string;

  public tableData!: Interfaces.TableData;

  public tableState: number = -1;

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

  public getDetailError: string[];
  // #endregion Property

  // #region ngOnInit
  ngOnInit(): void {
    this.checkRequiredFields(this.pageConfig.url);

    this.getData();
  }
  // #endregion ngOnInit

  // #region Check Input
  checkRequiredFields(input) {
    if (input === null ||
      input === undefined ||
      input === '') {
      this.logger.addWarning("Attribute 'url' is required",false);
    }
  }
  // #endregion Check Input

  // #region Fetch Data
  public getData(apiRequest?: ApiSearchRequestTable, sorting?: boolean) {
    try {
      this.loading = true;

      if (sorting == null) {
        sorting = false;
      }

      if (apiRequest == null) {
        apiRequest = new ApiSearchRequestTable();
      }

      let url = `${this.pageConfig.url}?orderBy=${apiRequest?.orderBy}&direction=${apiRequest?.direction}&page=${apiRequest?.page}&size=${apiRequest?.size}&paginate=${apiRequest?.paginate}&search=${apiRequest?.search}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.getDetailsEntity();

      this.apiService.getAll(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.apiResponse = result;
            if (!sorting) {
              this.getEntity();
            }
          },
          error => {
            
            this.logger.addError(error,true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }
  }

  public getDataQuery(apiRequest?: ApiSearchRequestTable, sorting?: boolean) {
    try {
      this.loading = true;

      if (sorting == null) {
        sorting = false;
      }

      if (apiRequest == null) {
        apiRequest = new ApiSearchRequestTable();
      }

      let url = `${this.pageConfig.url}?orderBy=${apiRequest?.orderBy}&direction=${apiRequest?.direction}&page=${apiRequest?.page}&size=${apiRequest?.size}&paginate=${apiRequest?.paginate}&search=${apiRequest?.search}`

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getAll(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Query All`);
            this.apiResponse = result;
            this.mappingQuery();
            this.loading = false;
          },
          error => {
            
            this.logger.addError(error,true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }
  }

  public getEntity() {
    this.apiService.getEntity(new ApiRequestModel(`/${this.pageConfig.url}`))
      .subscribe(
        result => {
          this.logger.addResponseLog(this.pageConfig.url, result, `Get Entity`);
          this.pageConfig.editableConfig = result[0];
          this.translate();
          this.mapping();
        },
        error => {
          
          this.logger.addError(error,true);
        },
        () => {
        }
      );
  }

  public getDetailsEntity() {
    this.apiService.getEntity(new ApiRequestModel(`/SmsPart`))
      .subscribe(
        result => {
          this.logger.addResponseLog(this.pageConfig.url, result, `Get Entity`);

          this.detailsModel = result[0].fields
            .filter(current => current.isPrivate == false);
          this.translateDetails();
        },
        error => {
          
          this.logger.addError(error,true);
        },
        () => {
        }
      );
  }

  public translate() {
    try {
      for (let index = 0; index < this.pageConfig.editableConfig.fields.length; index++) {
        const element = this.pageConfig.editableConfig.fields[index];

        var translatekey = `${this.pageConfig.url}.${element.friendlyName?.toLowerCase()}`;
        element.label = translatekey;

      }
    } catch (error) {

    }
  }

  public translateDetails() {
    try {
      for (let index = 0; index < this.detailsModel.length; index++) {
        const element = this.detailsModel[index];

        var translatekey = `SmsPart.${element.friendlyName?.toLowerCase()}`;
        element.label = translatekey;

      }
    } catch (error) {

    }
  }
  // #endregion Fetch Data

  // #region Customize Data
  public mapping() {
    try {
      this.tableData = new TableData();
      if (this.apiResponse == null) {
        this.tableState = 404;
        return;
      }

      if (this.apiResponse.content == null) {
        this.tableState = 1;
        return;
      }

      if (this.pageConfig.tableButton == null) {
        this.pageConfig.tableButton = new TableButton();
      }

      this.setPaging();

      this.setTableHeaders();

      this.setTableBody();

      this.tableState = 200;

      this.loading = false;
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public mappingQuery() {
    try {
      // this.tableData = new TableData();
      if (this.apiResponse == null) {
        this.tableState = 404;
        return;
      }

      if (this.apiResponse.content == null) {
        this.tableState = 1;
        return;
      }

      if (this.pageConfig.tableButton == null) {
        this.pageConfig.tableButton = new TableButton();
      }

      this.setPaging();

      this.setTableBody();

      this.tableState = 200;

      this.loading = false;
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public setPaging() {
    try {
      this.tableData.tablePaging = new TablePaging();
      let minValue = 1;
      let maxValue = 10;

      this.tableData.tablePaging.empty = this.apiResponse.empty;
      this.tableData.tablePaging.first = this.apiResponse.first;
      this.tableData.tablePaging.last = this.apiResponse.last;
      this.tableData.tablePaging.offset = this.apiResponse.pageable.offset;
      this.tableData.tablePaging.pageNumber = this.apiResponse.pageable.pageNumber + 1;
      this.tableData.tablePaging.pageSize = this.apiResponse.pageable.pageSize;
      this.tableData.tablePaging.paged = this.apiResponse.pageable.paged;
      this.tableData.tablePaging.sorted = this.apiResponse.pageable.sort.sorted;
      this.tableData.tablePaging.totalElements = this.apiResponse.totalElements;
      this.tableData.tablePaging.totalPages = this.apiResponse.totalPages;

      if (this.tableData.tablePaging.totalPages == 1) {
        this.tableData.tablePaging.pagingList.push(1);
        return;
      }

      if (this.tableData.tablePaging.pageNumber > 5) {
        minValue = this.tableData.tablePaging.pageNumber - 5;
        if (this.tableData.tablePaging.totalPages >= this.tableData.tablePaging.pageNumber + 5) {
          maxValue = this.tableData.tablePaging.pageNumber + 5;
        } else {
          maxValue = this.tableData.tablePaging.totalPages;
        }
      } else if (this.tableData.tablePaging.totalPages < 10) {
        maxValue = this.tableData.tablePaging.totalPages;
      }

      for (let index = minValue; index <= maxValue; index++) {
        this.tableData.tablePaging.pagingList.push(index);
      }

    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public setTableHeaders() {
    try {
      for (let index = 0; index < this.pageConfig.editableConfig.fields.length; index++) {
        const element = this.pageConfig.editableConfig.fields[index];

        var translatekey = `${this.pageConfig.url}.${element.friendlyName?.toLowerCase()}`;
        var initialHideColumn: string[] = [];
        if (this.hideColumn) {
          initialHideColumn = this.hideColumn.filter(current => current == element.fieldName);
        }

        if (element.fieldName == `id`
          || element.isPrivate == true
          || initialHideColumn.length > 0
        ) {
          this.tableData.tableHeader.push(
            { order: 1, name: translatekey, width: 0, sort: '', hide: true }
          );
        } else {
          this.tableData.tableHeader.push(
            { order: 1, name: translatekey, width: 0, sort: '', hide: false }
          );
        }
      }

      this.tableData.tableShowHeader = this.tableData.tableHeader;
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public setTableBody() {
    try {
      this.tableData.tableBody = [];
      let index: number = 1;

      if (this.apiResponse.first == false) {
        index = this.apiResponse.size * this.apiResponse.number;
      }

      this.apiResponse.content!.forEach(element => {

        this.tableData.tableBody.push(
          {
            rowNum: index,
            id: element['id'],
            data: Object.keys(element).map(key => (this.customizeValue(element[key])))
          }
        )

        index++;
      });

      this.confirmSelectModal();
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public customizeValue(value: any): string {
    if (value == null) {
      return value;
    }
    if (value instanceof String) {
      if (value.length > 40) {
        value = value.substring(0, 40);
        value += `...`;
      }
      return value;
    }
    if (value.length > 40) {
      return value[0] + `...`;
    }
    return value;
  }

  public customizeTooltip(tooltip: any) {
    var r = tooltip.getBoundingClientRect();
    tooltip.style.setProperty("--t", r.top + "px");
    tooltip.style.setProperty("--l", r.left + "px");
  }

  // #endregion Customize Data

  // #region Search and sort and refresh
  public searchData(popover: any) {
    if (popover == null) {
      return;
    }
    popover.close()
    this.backendRequest.search = `${this.searchKey}:${this.searchValue}`
    this.getDataQuery(this.backendRequest);
  }

  public changeSorting(item: Interfaces.TableHeader) {
    try {
      this.backendRequest.orderBy = item.name;

      if (item.sort == '' || item.sort == 'unsorted' || item.sort == 'sorted sorted-desc unsorted') {
        item.sort = 'sorted';
        this.backendRequest.direction = 'asc';
      } else if (item.sort == 'sorted') {
        item.sort = 'sorted sorted-desc';
        this.backendRequest.direction = 'desc';
      } else {
        item.sort = 'sorted sorted-desc unsorted';
        item.sort = '';
        this.backendRequest.direction = '';
      }

      this.getData(this.backendRequest, true);
      this.setTableBody();
      this.loading = false;
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public refreshData() {
    this.getData();
  }
  // #endregion Search and sort

  // #region Paging
  public changePage(page: number) {
    try {
      this.backendRequest.page = page;

      this.getData(this.backendRequest);
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public changePageSize(pageSize?: string) {
    try {
      this.backendRequest.size = Number(pageSize);
      this.backendRequest.page = 1;

      this.getData(this.backendRequest);
    } catch (error) {
      this.logger.addException(error,true);
    }
  }
  // #endregion Paging

  // #region Column Filter
  public openModal(content: any, size: string) {
    try {
      this.modalService.open(content, { size: size, ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
        if (result == 'Save click') {
          this.confirmSelectModal();
        }
        this.closeResult = `Closed with: ${result}`;

      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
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

        for (let column = 0; column < this.tableData.tableHeader.length; column++) {

          if (!this.tableData.tableHeader[column].hide) {
            thisItem.data.push(this.tableData.tableBody[row].data[column]);
            if (row == 0) {
              this.tableData.tableShowHeader.push(this.tableData.tableHeader[column]);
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
  @Input() parentApi !: any;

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
      this.getDetailError = [];
      this.getDetailError.push("Loading...");
      let url = `SmsPart?orderBy=&direction=&page=1&size=10&paginate=false&search=internalId:${id}`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }
      this.apiService.getSingleItem(new ApiRequestModel(url))
      .subscribe(
        result => {
          this.getDetailError = [];
          if (result.length == 0) {
              this.getDetailError.push('can not find anything');
            }
            for (let index = 0; index < this.detailsModel.length; index++) {
              const element = this.detailsModel[index];
              element.defValue = result[0][element.fieldName];

              if (element.fieldDatatype == 'Boolean') {
                element.defValue = false;
              }
            }

            this.detailsModelTop = this.detailsModel
              .filter(current => current.isPrivate == false
                && current.fieldDatatype == 'Integer'
                && current.defValue != ''
                && current.defValue != null);

            this.detailsModelMiddle = this.detailsModel
              .filter(current => current.isPrivate == false
                && current.fieldDatatype == 'String'
                && current.defValue != ''
                && current.defValue != null);

            this.detailsModelbotton = this.detailsModel
              .filter(current => current.isPrivate == false
                && current.fieldDatatype == 'Boolean'
                && current.defValue != null);

          },
          error => {
            
            this.logger.addError(error,true);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e,true);
    }
    this.openModal(content, 'xl');
  }

  public cancelSearch(popover: any) {

    if (popover == null) {
      return;
    }
    this.searchKey = '';
    this.searchValue = '';
    popover.close();
    this.backendRequest.search = '';
    this.getDataQuery(this.backendRequest);
  }

}