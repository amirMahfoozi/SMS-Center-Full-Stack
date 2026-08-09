import { Component, OnInit } from '@angular/core';
import { ChartBasicColumn, ChartBasicColumnItems } from '../../models/chart-basic-column';
import { ChartLineArea } from '../../models/chart-line-area';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ChartPersonalizationItems } from '../../models/chart-personalization';
import { HttpClient } from '@angular/common/http';
import { ChartTypeModel } from '../../models/chart-type-model';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { ApiResponseTable } from '../../models/api-response-table';
import { ChartModel } from '../../models/chart-model';
import { LoggerService } from 'src/app/services/logger.service';
import { Router } from '@angular/router';

@Component({
  selector: '.app-dashboard.container-xxl.flex-grow-1.p-0',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit {

  public chartTypeList: ChartTypeModel[];
  public chartTimeList: ChartTypeModel[];
  public cahrtDataList: ChartTypeModel[];

  public chartList!: ChartPersonalizationItems[];
  public chartListBackend!: ChartPersonalizationItems[];
  public thisChart!: ChartPersonalizationItems;
  public closeResult!: any;

  public basicColumn!: ChartBasicColumn;
  public pie!: ChartLineArea[];
  public rotateColumn!: ChartBasicColumn;
  public loading: boolean;
  public loadingPage: boolean;

  public actionCompeleted: boolean = false;

  constructor(
    private logger: LoggerService
    , private apiService: UserApiService
    , private router: Router
    , private modalService: NgbModal
    , private http: HttpClient
  ) {
    this.chartTypeList = [];
    this.cahrtDataList = [];
    this.chartTimeList = [];
    this.chartListBackend = [];

    this.loading = true;
    this.loadingPage = false;
    this.chartList = [];
    this.pie = [];
    this.thisChart = new ChartPersonalizationItems();
    this.thisChart.chartDetail = new ChartModel("", "", "", "");
  }

  public ngOnInit(): void {
    try {
      this.http.get<any>
        ("./assets/dashboard/ChartData.json")
        .subscribe((settings) => {
          this.chartTypeList = settings.chartType;
          this.chartTimeList = settings.chartTime;
          this.cahrtDataList = settings.chartData;
        });

      this.getData();
    } catch (error) {
      
      this.logger.addException(error,true);
    }
  }

  public getData() {
    try {
      this.loading = true;

      var userName=localStorage.getItem('userName');
      if (userName==null||userName=='') {
        this.router.navigate([""]);
        return;
      }

      let url = `SmsDashboard?orderBy=orderNum&direction=&page=0&size=1000&paginate=true&search=ownerId~${userName}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getAll(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.mapData(result);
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

  public mapData(result: ApiResponseTable) {
    try {
      if (!result.content) {
        return;
      }

      for (let index = 0; index < result.content.length; index++) {
        const element = result.content[index];

        const newElemet = new ChartPersonalizationItems();

        newElemet.id = element.id;
        newElemet.chartType = element.chartType;
        newElemet.order = element.orderNum;
        newElemet.chartDetail = new ChartModel(element.columnName, element.tableName, element.period, element.name);
        newElemet.title = element.title;

        if (!newElemet.chartDetail || !newElemet.chartType || !newElemet.id) {
          continue;
        }

        this.chartList.push(newElemet);
        this.chartListBackend.push(newElemet);
      }
      this.loadingPage = false;

    } catch (error) {
      
      this.logger.addException(error,true);
    }
  }

  public close(id: number) {
        this.chartList.splice(id, 1);
  }

  // public add(data: string, timing: any, type: string) {
  public add() {
    try {

      var thisChartNewValue = new ChartPersonalizationItems();
      thisChartNewValue.order = this.chartList.length;
      thisChartNewValue.title = this.thisChart.title;
      thisChartNewValue.chartType = this.thisChart.chartType;
      thisChartNewValue.chartDetail = new ChartModel("", "smspart", "", "");
      thisChartNewValue.chartDetail.field = this.thisChart.chartDetail.field;
      switch (this.thisChart.chartDetail.interval) {
        case "1":
          thisChartNewValue.chartDetail.interval = "1h";
          thisChartNewValue.chartDetail.period = "1d";
          break;
        case "30":
          thisChartNewValue.chartDetail.interval = "1d";
          thisChartNewValue.chartDetail.period = "30d";
          break;
        case "7":
          thisChartNewValue.chartDetail.interval = "1d";
          thisChartNewValue.chartDetail.period = "7d";
          break;
        case "365":
          thisChartNewValue.chartDetail.interval = "30d";
          thisChartNewValue.chartDetail.period = "365d";
          break;
        default:
          break;
      }
      if (!thisChartNewValue.chartDetail || !thisChartNewValue.chartType
        || !thisChartNewValue.chartDetail.field || !thisChartNewValue.chartDetail.interval || !thisChartNewValue.chartDetail.period) {
        return;
      }
      this.chartList.push(thisChartNewValue);

      this.modalService.dismissAll();

    } catch (error) {
      
      this.logger.addException(error,true);
    }
  }

  public openModal(content: any) {
    try {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
        if (result == 'Save click') {
        }
        this.closeResult = `Closed with: ${result}`;

      }, (reason) => {
        this.closeResult = `Dismissed `;
      });
    } catch (error) {
      this.logger.addException(error,true);
    }
  }
  public onSubmit() {
    try {
      this.loadingPage = true;
      var backendData: any[] = [];
      for (let index = 0; index < this.chartList.length; index++) {
        const element = this.chartList[index];

        var newElement = {
          "name": element.chartDetail.interval,
          "title": element.title,
          "chartType": element.chartType,
          "columnName": element.chartDetail.field,
          "tableName": element.chartDetail.table,
          "period": element.chartDetail.period,
          "orderNum": element.order
        };

        backendData.push(newElement);
      }
      //url for delete
      let url = `SmsDashboard/ids?`;
      for (let index = 0; index < this.chartListBackend.length; index++) {
        const element = this.chartListBackend[index];
        if(element.id){
        if(index == 0){
          url += 'ids=';
        }
        else{
          url += '&ids=';
        }
        url += element.id;
      }
      }
      if(url != "SmsDashboard/ids?"){
      //calling delete api
      this.apiService.deleteItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.postItems(backendData);
          },
          error => {
              this.postItems(backendData);
          },
          () => {
            console.log(`Completed!`);
          }
        );
      }else{
        this.postItems(backendData);
      }

    } catch (e) {
      this.logger.addException(e,true);
    }
    

  }
  public postItems(backendData){
      try {
        //calling add api
      console.log(backendData);
      this.apiService.postItem(new ApiRequestModel(`SmsDashboard/array`, backendData))
        .subscribe(
          result => {
            console.log(result);
            this.chartList = [];
            this.getData();
            this.actionCompeleted = true;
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
}
