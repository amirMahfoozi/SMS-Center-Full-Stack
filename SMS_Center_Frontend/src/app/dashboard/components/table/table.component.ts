// #region Import
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import * as Interfaces from '../../interfaces/table';
import { TableBody } from '../../models/table-body';
import { NgbModal, ModalDismissReasons, NgbOffcanvas, NgbPopover } from '@ng-bootstrap/ng-bootstrap';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { ApiResponseTable } from '../../models/api-response-table';
import { TableData } from '../../models/table-data';
import { TableButton } from '../../models/table-button';
import { PageConfig } from '../../models/editable-global';
import { Field } from '../../models/entity-defin';
import { UserApiService } from '../../services/user-api.service';
import { DropdownService } from 'src/app/services/dropdown.service';
import { Dropdown } from 'src/app/models/dropdown';
import { TranslateService } from '@ngx-translate/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { TablePaging } from '../../models/table-paging';
import { TableHeader } from '../../models/table-header';
import { PersianCalendarNewService } from 'src/app/services/persian-calendar-new-service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '<app-table>',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
// #endregion Import

export class TableComponent implements OnInit {
  // #region Constractor
  public constructor(private logger: LoggerService
    , private modalService: NgbModal
    , private offcanvasService: NgbOffcanvas
    , private apiService: UserApiService
    , private dropdownService: DropdownService
    , public translateService: TranslateService
    , private dateService: PersianCalendarNewService
  ) {
    this.showBodyNumber = [];
    this.backendRequest = new ApiSearchRequestTable;
    this.thisValue = [];
    this.tableFields = [];
  
    if (this.dontNeedAdd==null) {
      this.dontNeedAdd=true;
    }
  }
  // #endregion Constractor

  // #region Signicher
  @Input() pageConfig!: PageConfig;

  @Input() dontNeedAdd?: boolean;

  @Output() OpenCustomizeAdd =  new EventEmitter();

  @ViewChild('datePicker') public popoverDataPicker!: NgbPopover;

  public openAddParent(){
    this.OpenCustomizeAdd.emit();
  }
  // #endregion Signicher

  // #region Property
  public apiResponse!: ApiResponseTable;

  public loading: boolean = true;

  public errorStateMessage: string = "";

  public searchValue: string = '';

  public searchKey: string = '';

  public actionCompeleted: boolean = false;

  public showBodyNumber!: number[];

  public backendRequest: ApiSearchRequestTable;

  public closeResult!: string;

  public tableData!: Interfaces.TableData;

  public tableState: number = -1;

  public thisValue: Field[];

  public tableFields: Field[];

  public checkAllProp: boolean = true;

  public modalTitle: string = 'افزودن';

  public modalIsAdd: boolean = true;

  public modalDeleteConfirm: boolean = false;

  public deleteSelectedItem?: any;

  public submitted: boolean = true;

  public dropDownCount: number = 0;

  public shakeFrom: boolean = false;

  public detailsModelMiddle!: TableBody;

  public detailsModelId !: number;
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
      this.logger.addWarning("Attribute 'url' is required", false);
    }
  }
  // #endregion Check Input

  // #region Fetch Data
  public getData(apiRequest?: ApiSearchRequestTable) {
    try {
      this.loading = true;
      this.errorStateMessage = "";

      if (apiRequest == null) {
        apiRequest = new ApiSearchRequestTable();
      }

      let url = `${this.pageConfig.url}?orderBy=${apiRequest?.orderBy}&direction=${apiRequest?.direction}&page=${apiRequest?.page}&size=${apiRequest?.size}&paginate=${apiRequest?.paginate}&search=${apiRequest?.search}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getAll(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.apiResponse = result;
            this.getEntity();
          },
          error => {
            this.handleTableError(error);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public getDataQuery(apiRequest?: ApiSearchRequestTable) {
    try {
      this.loading = true;
      this.errorStateMessage = "";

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
            this.handleTableError(error);
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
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
          this.handleTableError(error);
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

        var exactMatch = new RegExp(`Enum`);
        if (element.fieldDatatype.match(exactMatch)
          && element.defValue) {
          element.defValue = element.defValue.substring(element.defValue.indexOf('.') + 1);
        }

      }
    } catch (error) {
      this.logger.addException(error, true);
    }
  }
  // #endregion Fetch Data

  // #region Customize Data
  public mapping() {
    try {
      this.tableData = new TableData();
      if (this.apiResponse == null) {
        this.tableState = 404;
        this.loading = false;
        this.errorStateMessage = 'No response received from backend.';
        return;
      }

      if (this.apiResponse.content == null) {
        this.tableState = 1;
        this.loading = false;
        this.errorStateMessage = 'The backend response did not contain table content.';
        return;
      }

      if (this.pageConfig.tableButton == null) {
        this.pageConfig.tableButton = new TableButton();
      }

      this.setPaging();

      this.setTableHeaders();

      this.setTableBody();

      this.getEditableField();

      this.tableState = 200;

      this.loading = false;
    } catch (error) {
      this.handleTableError(error);
    }
  }

  public mappingQuery() {
    try {
      // this.tableData = new TableData();
      if (this.apiResponse == null) {
        this.tableState = 404;
        this.loading = false;
        this.errorStateMessage = 'No response received from backend.';
        return;
      }

      if (this.apiResponse.content == null) {
        this.tableState = 1;
        this.loading = false;
        this.errorStateMessage = 'The backend response did not contain table content.';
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
      this.handleTableError(error);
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
      this.logger.addException(error, true);
    }
  }

  public setTableHeaders() {
    try {
      for (let index = 0; index < this.pageConfig.editableConfig.fields.length; index++) {
        const element = this.pageConfig.editableConfig.fields[index];

        var translatekey = `${this.pageConfig.url}.${element.friendlyName?.toLowerCase()}`;

        if (element.fieldName == `id`
          || element.isPrivate == true
        ) {
          this.tableData.tableHeader.push(
            { order: 1, name: translatekey, width: 0, sort: '', hide: true }
          );
          this.checkAllProp = true;
        } else {
          this.tableData.tableHeader.push(
            { order: 1, name: translatekey, width: 0, sort: '', hide: false }
          );
        }
      }

      this.tableData.tableShowHeader = this.tableData.tableHeader;
    } catch (error) {
      this.logger.addException(error, true);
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
      this.logger.addException(error, true);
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
    // var r = tooltip.getBoundingClientRect();
    // tooltip.style.setProperty("--t", r.top + "px");
    // tooltip.style.setProperty("--l", r.left + "px");
  }

  public getEditableField() {
    try {

      // if (this.thisValue != null
      //   && this.thisValue.length != 0) {
      //   return;
      // }

      this.thisValue = this.pageConfig.editableConfig.fields.filter(current => current.isPrivate == false
        || current.fieldName == `id`
      );

      this.tableFields = this.pageConfig.editableConfig.fields;

      this.submitted = false;
      for (let index = 0; index < this.thisValue.length; index++) {
        const element = this.thisValue[index];
        element.isInvalid = false;
        element.message = '';

        if (element.fieldDatatype == `boolean`) {
          element.ismAndaTory = true;
          if (element.defValue == null) {
            element.defValue = false;
          }
          continue;
        }
        let exactMatch2 = new RegExp(`ArrayListu003[a-zA-Z0-9]{1,100}`);

        let exactMatch = new RegExp(`[a-zA-Z]{1,100}[.]{1}[a-zA-Z]{1,100}`);

        if ((element.fieldDatatype.match(exactMatch) != null
          || element.fieldDatatype.match(exactMatch2) != null)
          && element.fieldDatatype.indexOf('String') < 0
          && element.fieldDatatype.indexOf('VariableValue') < 0
        ) {
          var detailsUrl = this.dropdownService.getUrl(element.fieldDatatype);
          if (!this.apiService.tokenValidation(new ApiRequestModel(detailsUrl))) {
            return;
          }
          if (detailsUrl != ``) {
            this.dropDownCount++;
            this.apiService.getWitoutPage(new ApiRequestModel(detailsUrl))
              .subscribe(
                result => {
                  if (result.length == 0) {
                    element.dropDownValue = [];
                    element.dropDownValue.push({ id: null, friendlyName: "No Data" } as Dropdown);
                  } else {
                    var label = this.dropdownService.getLabel(element.fieldDatatype);
                    if (label != `` && this.pageConfig.url != `Product`) {
                      element.dropDownValue = result.map(current =>
                        ({ id: current.id, friendlyName: current[label] }) as Dropdown);
                    } else {
                      element.dropDownValue = result.map(current =>
                        ({ id: current.id, friendlyName: current.friendlyName }) as Dropdown);
                    }
                  }
                  this.dropDownCount--;

                },
                error => {
                  this.logger.addError(error, true);
                },
                () => {
                  console.log(`Completed!`);
                }
              );
          } else {
            this.logger.addWarning(`Cannot find dropdown url ${element.fieldDatatype} // ${element.friendlyName}`, false)
          }
        }

        exactMatch = new RegExp(`[a-zA-Z]{1,100}Enum`);
        if (element.fieldDatatype.match(exactMatch) != null ||
          element.fieldDatatype.indexOf('VariableValue') >= 0) {
          element.dropDownValue = this.dropdownService.getEnum(element.fieldDatatype);
          element.ismAndaTory = true;
        }
      }
    } catch (error) {
      this.logger.addException(error, true);
      this.thisValue;
    }
  }
  // #endregion Customize Data

  // #region Add Edit
  public openEditModal(content: any) {
    try {
      this.offcanvasService.open(content, { position: 'end' }).result.then(
        (result) => {
          this.closeResult = `Closed with: ${result}`;
        },
        (reason) => {
          this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        },
      );
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public openEdit(content: any, rowNum: number) {
    this.modalTitle = 'Edit';

    this.thisValue = this.pageConfig.editableConfig.fields
      .filter(current => (current.isPrivate == false
        && current.noEditable == false)
        || current.fieldName == `id`);

    if (this.apiResponse.content != null) {
      var tableObjects = Object.keys(this.apiResponse.content[0]);

      for (let tableObject of tableObjects) {
        var foundedItem = this.thisValue.filter(x => x.friendlyName == tableObject)[0];
        if (foundedItem != null) {
          foundedItem.defValue = this.apiResponse.content[rowNum][tableObject];
        }

      }
      this.openEditModal(content);
    }
  }

  public openAdd(content: any) {
    this.modalTitle = 'Add';
    this.thisValue = [];
    this.thisValue = this.pageConfig.editableConfig.fields.filter(current => current.isPrivate == false);

    if (this.thisValue.length == 0) {

      this.thisValue = this.pageConfig.editableConfig.fields.filter(current => current.isPrivate == false);
      for (let index = 0; index < this.thisValue.length; index++) {
        const element = this.thisValue[index];
        element.isInvalid = false;
        element.message = '';
      }
    }
    this.openEditModal(content);
  }

  public checkValidation(item: number): boolean {
    const element = this.thisValue[item];
    if (this.shakeFrom == null) {
      this.shakeFrom = false;
    }
    if (element.fieldDatatype == `boolean`) {
      if (element.defValue === null || element.defValue === undefined) {
        element.message = "table.required";
        element.isInvalid = true;
        this.shakeFrom = true;
        return false;
      } else {
        element.message = "";
        element.isInvalid = false;
        this.checkInvalidCount();
        return true;
      }
    }
    if ((element.ismAndaTory || element.validations != null)
      && (element.defValue == null || element.defValue == '')
    ) {
      element.message = "table.required";
      element.isInvalid = true;
      this.shakeFrom = true;
      return false;
    }

    if (element.fieldDatatype == 'Integer'
      && (element.validations == null || element.validations == '')) {
      element.validations = '\d*';
    }

    if (element.validations != null
      && element.defValue == null) {
      element.message = "table.required";
      element.isInvalid = true;
      this.shakeFrom = true;
      return false;
    }

    if (element.validations != ""
      && element.validations != null
    ) {
      let exactMatch = new RegExp(element.validations);
      if (!exactMatch.test(element.defValue)) {
        element.message = "table.format";
        element.isInvalid = true;
        this.shakeFrom = true;
        return false;
      }
    }

    element.message = '';
    element.isInvalid = false;
    this.checkInvalidCount();
    return true;
  }

  public checkInvalidCount() {
    try {
      var foundedError = this.thisValue
        .filter(current => current.isInvalid == true);
      if (foundedError.length > 0) {
        this.shakeFrom = true;
      } else {
        this.shakeFrom = false;
      }
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public checkValidationAll(): boolean {
    var validData: boolean = true;
    for (let index = 0; index < this.thisValue.length; index++) {
      const element = this.thisValue[index];
      if (!this.checkValidation(index)) {
        validData = false;
        this.shakeFrom = true;
      }
    }
    return validData;
  }

  public onSubmit(offcanvas: any) {
    this.submitted = true;
    try {
      if (!this.checkValidationAll()) {
        this.submitted = false;
        return;
      }
      var backentJson = {};
      for (let index = 0; index < this.thisValue.length; index++) {
        const element = this.thisValue[index];
        let exactMatch = new RegExp(`ArrayList`);
        if (element.fieldDatatype.match(exactMatch) != null) {
          backentJson[element.fieldName] = [];
          if (typeof (element.defValue) == "string") {
            backentJson[element.fieldName].push(element.defValue);
          } else if (element.defValue instanceof Array) {
            for (let index = 0; index < element.defValue.length; index++) {
              const defelement = element.defValue[index];
              backentJson[element.fieldName].push(defelement);
            }
          }

          continue;
        }

        exactMatch = new RegExp(`Enum`);
        if (element.fieldDatatype.match(exactMatch) != null
          && element.defValue == ``) {
          backentJson[element.fieldName] = null;
          continue;
        }

        if (element.defValue != null
          && typeof (element.defValue) == "string"
        ) {
          exactMatch = new RegExp(`double`);
          if (element.defValue.match(exactMatch) != null) {
            backentJson[element.fieldName] = 0;
            continue;
          }
        }

        backentJson[element.fieldName] = element.defValue;
      }

      var test = JSON.stringify(backentJson)
      console.log(test);
      //TODO: UnComment When Patch Api debug
      if (this.modalTitle == `Edit`) {
        const editUrl = `${this.pageConfig.url}/${backentJson['id']}`
        this.apiService.patchItem(new ApiRequestModel(editUrl, backentJson))
          .subscribe(
            result => {
              this.getData();
              this.actionCompeleted = true;
              this.submitted = false;
              offcanvas.dismiss('Cross click');
            },
            error => {
              this.logger.addError(error, true);
              this.submitted = false;
            },
            () => {
              console.log(`Completed!`);
            }
          );
      } else {
        this.apiService.postItem(new ApiRequestModel(this.pageConfig.url, backentJson))
          .subscribe(
            result => {
              this.getData();
              this.actionCompeleted = true;
              this.submitted = false;
              offcanvas.dismiss('Cross click');
            },
            error => {
              this.logger.addError(error, true);
              this.submitted = false;
            },
            () => {
              console.log(`Completed!`);
            }
          );
      }
    } catch (e) {
      this.logger.addException(e, true);
      this.submitted = false;
    }
  }
  // #endregion Add Edit

  // #region Search and sort and refresh
  public searchData(popover: any) {
    if (popover == null) {
      return;
    }
    popover.close();
    this.backendRequest.search = `${this.searchKey}~${this.searchValue}`;
    this.getDataQuery(this.backendRequest);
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

  public changeSorting(item: Interfaces.TableHeader) {
    try {
      this.loading = true;
      var foundedItem = this.tableFields
        .filter(current => current.label == item.name);

      if (!foundedItem
        || !foundedItem[0]
        || !foundedItem[0].friendlyName) {
        this.logger.addWarning(`could not sort with this item`, false);
        return;
      }

      this.backendRequest.orderBy = foundedItem[0].friendlyName;

      var thisState = '';
      if (item.sort == '' || item.sort == 'unsorted' || item.sort == 'sorted sorted-desc unsorted') {
        thisState = 'sorted';
        this.backendRequest.direction = 'asc';
      } else if (item.sort == 'sorted') {
        thisState = 'sorted sorted-desc';
        this.backendRequest.direction = 'desc';
      } else {
        thisState = 'sorted sorted-desc unsorted';
        this.backendRequest.direction = '';
        this.backendRequest.orderBy = '';
      }
      this.noSortAll();
      item.sort = thisState;


      this.getDataQuery(this.backendRequest);
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public noSortAll() {
    try {
      for (let index = 0; index < this.tableData.tableShowHeader.length; index++) {
        const element = this.tableData.tableShowHeader[index];

        element.sort = '';
      }
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public refreshData() {
    this.getData();

    this.backendRequest = new ApiSearchRequestTable();
  }
  // #endregion Search and sort

  // #region Paging
  public changePage(page: number) {
    try {
      this.backendRequest.page = page;

      this.getDataQuery(this.backendRequest);
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public changePageSize(pageSize?: string) {
    try {
      this.backendRequest.size = Number(pageSize);
      this.backendRequest.page = 1;

      this.getDataQuery(this.backendRequest);
    } catch (error) {
      this.logger.addException(error, true);
    }
  }
  // #endregion Paging

  // #region Delete
  public deleteRow(item: any) {
    this.confirmSelectModal();
    this.modalDeleteConfirm = true;
    this.deleteSelectedItem = item;
  }

  public deleteEvent(childAction: boolean) {
    this.modalDeleteConfirm = false;
    if (childAction) {
      this.deleteItem(this.deleteSelectedItem);
    }
  }

  public deleteItem(item: any) {
    try {
      let url = `${this.pageConfig.url}/ids?ids=${item}`;

      this.apiService.deleteItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(this.pageConfig.url, result, `Delete`);
            if (result == null) {
              this.getData();
              this.actionCompeleted = true;
            }
          },
          error => {
            if (error.error.text == 'Deleted') {
              this.getData();
              this.actionCompeleted = true;
            }
            else {
              this.logger.addError(error, true);
            }
          },
          () => {
            console.log(`Completed!`);
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }
  // #endregion Delete

  // #region Column Filter
  public openModal(content: any) {
    this.updateCheck();
    try {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
        if (result == 'Save click') {
          this.confirmSelectModal();
        }
        this.closeResult = `Closed with: ${result}`;

      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public openModalSize(content: any, size: string) {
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
      this.logger.addException(error, true);
    }
  }

  public checkAll() {
    this.checkAllProp = !this.checkAllProp;
    for (let index = 0; index < this.tableData.tableHeader.length; index++) {
      this.tableData.tableHeader[index].hide = this.checkAllProp;

    }
  }

  public changeCheck(item: TableHeader) {
    item.hide = !item.hide;
    this.updateCheck();
  }

  public updateCheck() {
    let isAllOK = true;
    for (let index = 0; index < this.tableData.tableHeader.length; index++) {
      if (this.tableData.tableHeader[index].hide == true) {
        isAllOK = false;
      }
    }
    this.checkAllProp = !isAllOK;
  }

  public confirmSelectModal() {
    try {
      this.tableData.tableShowHeader = [];
      this.tableData.tableShowBody = [];

      if (this.tableData.tableBody.length == 0) {
        this.tableData.tableShowHeader = this.tableData.tableHeader.filter(current => current.hide == false);
        return;
      }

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
      this.logger.addException(e, true);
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
      this.logger.addException(error, true);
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

  public monthName: string = '';

  changeMonth(val: string) {
    if (this.popoverDataPicker.isOpen()) {
      this.popoverDataPicker.close();
    }
    this.monthName = val;
  }

  public getDetails(content: any, id: number) {
    this.detailsModelId = id;
    this.detailsModelMiddle = this.tableData.tableShowBody[id];
    this.openModalSize(content, 'xl');
  }

  public shareCheckedList(item: any[]) {
    console.log(item);
  }

  public convertToLocalDate(data: any) {
    if (typeof data === "string") {
      return this.dateService.convertToLocalDate(data);
    }
    return data;
  }

  private handleTableError(error: any): void {
    this.loading = false;
    this.tableState = 500;
    if (!this.tableData) {
      this.tableData = new TableData();
    }
    this.errorStateMessage = 'This page could not be loaded. Please check the backend connection or API compatibility.';
    this.logger.addError(error, true);
  }
}
