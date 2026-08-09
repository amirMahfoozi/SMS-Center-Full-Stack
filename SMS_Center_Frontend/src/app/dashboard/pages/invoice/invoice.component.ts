import { Component, OnInit } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-invoice.container-xxl.flex-grow-1.p-0',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})

export class InvoiceComponent implements OnInit{
  loading: boolean = true;
  public apiResponse: any;

  public constructor(
    private logger: LoggerService
    , private apiService: UserApiService
    ) {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Invoice';
    this.apiResponse = null;
  }
  ngOnInit(): void {
    this.getData();
  }

  public pageConfig: PageConfig;

  public getData(apiRequest?: ApiSearchRequestTable) {
    try {
      this.loading = true;

      if (apiRequest == null) {
        apiRequest = new ApiSearchRequestTable();
      }

      let url = `Invoice?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      if(!this.apiService.tokenValidation(new ApiRequestModel(url))){
        return;
      }

      this.apiService.getAll(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.apiResponse = result;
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

}
