import { Component, Input, OnInit } from '@angular/core';
import {
  ChartBasicColumn,
  ChartBasicColumnItems,
} from '../../models/chart-basic-column';
import { ChartLineArea } from '../../models/chart-line-area';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import * as Setting from '../../../../assets/settings.json';
import { ChartZoomableTimeseries } from '../../models/chart-zoomable-timeseries';
import { PageConfig } from '../../models/editable-global';
import { Field } from '../../interfaces/entity-defin';
import { TableBody } from '../../models/table-body';
import { TableButton } from '../../models/table-button';
import { TableData } from '../../models/table-data';
import { TablePaging } from '../../models/table-paging';
import * as Interfaces from '../../interfaces/table';
import { ChartModel, ChartStandardModel } from '../../models/chart-model';
import { ChartService } from '../../services/chart.service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-report-chart',
  templateUrl: './report-chart.component.html',
  styleUrls: ['./report-chart.component.css'],
})
export class ReportChartComponent implements OnInit {
  public basicColumn!: ChartBasicColumn;
  public pie!: ChartLineArea[];
  public rotateColumn!: ChartBasicColumn;
  public lineChart!: ChartZoomableTimeseries[];
  public setting: any = Setting;

  public pageConfig: PageConfig;

  public direction: string = "desc";

  public loading: boolean = true;

  public apiResponse!: any;

  public detailsModel: Field[];

  public tableData!: Interfaces.TableData;

  public tableState: number = -1;

  public hideColumn: string[];

  public dayPeriodNum: number = 1;

  public searchKey: any;

  public searchValue: any;

  public backendDataStandart!: ChartStandardModel;

  @Input() reportUrl!: string;
  @Input() title!: string;

  constructor(
    private logger: LoggerService,
    private charService: ChartService,
    private apiService: UserApiService
  ) {
    this.loading = true;
    this.pie = [];
    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'SmsReq';
    this.detailsModel = [];
    this.hideColumn = [];
    this.backendValue = new ChartModel(`${this.reportUrl}`, `smspart`, `365d`, `30d`);
  }

  public lineChartModel1: ChartModel = new ChartModel(`partnumber`, `smspart`, `365d`, `30d`);
  public lineChartModel2: ChartModel = new ChartModel(`partnumber`, `smspart`, `365d`, `30d`);
  public lineChartModel3: ChartModel = new ChartModel(`partnumber`, `smspart`, `365d`, `30d`);
  public backendValue: ChartModel;

  public ngOnInit(): void {
    try {
      if (!this.reportUrl) {
        // /reportchart uses this component directly as a page, so it does not
        // receive @Input values.  Use a professional default SMS traffic metric
        // instead of rendering a blank page.
        this.reportUrl = 'partnumber';
      }
      if (!this.title) {
        this.title = 'Menu.ReportChart';
      }
      this.lineChartModel1.field = this.reportUrl;
      this.lineChartModel2.field = this.reportUrl;
      this.lineChartModel3.field = this.reportUrl;
      this.backendValue = new ChartModel(`${this.reportUrl}`, `smspart`, `365d`, `30d`);
      this.fetchData();
    } catch (error) {
      this.logger.addException(error,true);
    }
  }
  public fetchData() {
    try {
      this.loading = true;
      let url = `queryBase/interval?field=${this.backendValue.field}&tbl=${this.backendValue.table}&period=${this.backendValue.period}&interval=${this.backendValue.interval}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
        (result) => {
          this.logger.addResponseLog(url, result, `Get Witout Page`);
          this.apiResponse = result;
          this.backendDataStandart = this.charService.customizeData(this.backendValue, result);
          this.TableMapping();
        },
        (error) => {
          this.logger.addException(error,true);
        },
        () => { }
      );
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public searchData() {
    try {
      this.loading = true;

      let url = `SmsStatistics?search=select cnt,ownerfield from (select sum(${this.reportUrl}field) as cnt,ownerfield from alpha.smspart1 where ts >= NOW-${this.dayPeriodNum}d and ts <= NOW group by ownerfield ) where ${this.searchKey} = ${this.searchValue} order by cnt ${this.direction}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
        (result) => {
          this.logger.addResponseLog(url, result, `Get Witout Page`);
          this.apiResponse = result;
          this.map(result);
          this.TableMapping();
          this.loadLineChart(this.dayPeriodNum);
        },
        (error) => {
          this.logger.addError(error,true);
        },
        () => { }
      );
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  private loadLineChart(dayPeriod: number) {
    try {
      this.loading = true;
      let url = `SmsStatistics?search=select Sum(${this.reportUrl}field) as cnt, FIRST(ts) from alpha.smspart1 INTERVAL(${dayPeriod}d) SLIDING(${dayPeriod}d)`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
        (result) => {
          this.logger.addResponseLog(url, result, `Get Witout Page`);
          this.mapLineChart(result, dayPeriod);
        },
        (error) => {
          this.logger.addError(error,true);
        },
        () => { }
      );
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  private map(result: any) {
    try {
      var seriesModel: ChartBasicColumnItems[] = [];
      var labelsValue: string[] = [];
      this.pie = [];
      for (let index = 0; index < result.length; index++) {
        const element = result[index];
        seriesModel.push(
          new ChartBasicColumnItems(element.ownerfield, [element.cnt])
        );
        labelsValue.push(element.ownerfield);

        this.pie.push(new ChartLineArea(element.ownerfield, element.cnt));
      }

      this.rotateColumn = new ChartBasicColumn(
        seriesModel,
        labelsValue,
        'Value is {{value}}',
        'Part Number'
      );
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  private mapLineChart(result: any, dayPeriod: number) {
    try {
      this.lineChart = [];

      switch (dayPeriod) {
        case 30: //day of month
          var resultIndex = 0;
          for (let index = 1; index < 31; index++) {
            if (result[resultIndex]) {
              if (
                new Date(result[resultIndex]['first(ts)']).getDate() == index
              ) {
                this.lineChart.push(
                  new ChartZoomableTimeseries(
                    index.toString(),
                    result[resultIndex]['cnt']
                  )
                );
                resultIndex++;
                continue;
              }
            }
            this.lineChart.push(
              new ChartZoomableTimeseries(index.toString(), 0)
            );
          }
          break;
        case 1: //hours
          var resultIndex = 0;
          for (let index = 1; index < 24; index++) {
            if (result[resultIndex]) {
              if (
                new Date(result[resultIndex]['first(ts)']).getHours() == index
              ) {
                this.lineChart.push(
                  new ChartZoomableTimeseries(
                    index.toString(),
                    result[resultIndex]['cnt']
                  )
                );
                resultIndex++;
                continue;
              }
            }
            this.lineChart.push(
              new ChartZoomableTimeseries(index.toString(), 0)
            );
          }
          break;

        case 7: //Weekly
          var resultIndex = 0;
          for (let index = 0; index < 7; index++) {
            if (result[resultIndex]) {
              if (
                new Date(result[resultIndex]['first(ts)']).getDay() == index
              ) {
                this.lineChart.push(
                  new ChartZoomableTimeseries(
                    this.setting.weekDay[index].symbolEn,
                    result[resultIndex]['cnt']
                  )
                );
                resultIndex++;
                continue;
              }
            }
            this.lineChart.push(
              new ChartZoomableTimeseries(
                this.setting.weekDay[index].symbolEn,
                0
              )
            );
          }
          break;

        case 365: //month
          var resultIndex = 0;
          for (let index = 1; index < 13; index++) {
            if (result[resultIndex]) {
              if (
                new Date(result[resultIndex]['first(ts)']).getMonth() == index
              ) {
                this.lineChart.push(
                  new ChartZoomableTimeseries(
                    this.setting.gregorianMonth[index - 1].symbolEn,
                    result[resultIndex]['cnt']
                  )
                );
                resultIndex++;
                continue;
              }
            }
            this.lineChart.push(
              new ChartZoomableTimeseries(
                this.setting.gregorianMonth[index - 1].symbolEn,
                0
              )
            );
          }
          break;
        default:
          break;
      }
    } catch (error) {
      this.logger.addException(error,true);
    }
    this.loading = false;
  }

  public changePeriod(period: any) {
    // try {
    //   this.load(Number(period));
    // } catch (error) {
    //   this.logger.addException(error);
    // }
  }

  // #region Customize Data
  public TableMapping() {
    try {
      this.tableData = new TableData();
      if (this.backendDataStandart == null) {
        this.tableState = 404;
        return;
      }

      if (this.backendDataStandart.titles.length <= 0 || this.backendDataStandart.values.length <= 0) {
        this.tableState = 1;
        return;
      }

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
      this.tableData.tablePaging.pageNumber =
        this.apiResponse.pageable.pageNumber + 1;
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
        if (
          this.tableData.tablePaging.totalPages >=
          this.tableData.tablePaging.pageNumber + 5
        ) {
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
      var tableHeaders = ["Period", "Value"];
      for (
        let index = 0;
        index < tableHeaders.length;
        index++
      ) {
        const element = tableHeaders[index];

        var translatekey = `${element.toLowerCase()}`;
        var initialHideColumn: string[] = [];
        if (this.hideColumn) {
          initialHideColumn = this.hideColumn.filter(
            (current) => current == element
          );
        }
        this.tableData.tableHeader.push({
          order: 1,
          name: translatekey,
          width: 0,
          sort: '',
          hide: false,
        });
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

      this.backendDataStandart.values.forEach((element) => {
        this.tableData.tableBody.push({
          rowNum: index,
          id: element['id'],
          data: [this.customizeValue(this.backendDataStandart.titles[index - 1]), this.customizeValue(element.value)],
        });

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
    tooltip.style.setProperty('--t', r.top + 'px');
    tooltip.style.setProperty('--l', r.left + 'px');
  }

  // #endregion Customize Data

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

  public changeTimeChart(newTiming: string) {
    try {
      this.loading = true;

      switch (newTiming) {
        case '1':
          this.backendValue.period = '1d';
          this.backendValue.interval = '1h';
          break;

        case '7':
          this.backendValue.period = '7d';
          this.backendValue.interval = '1d';
          break;

        case '30':
          this.backendValue.period = '30d';
          this.backendValue.interval = '1d';
          break;

        case '365':
          this.backendValue.period = '365d';
          this.backendValue.interval = '30d';
          break;

        default:
          break;
      }
      this.fetchData();
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public changeData(data: string) {
    try {
      this.loading = true;
      this.backendValue.field = data;

      this.fetchData();
    } catch (error) {
      this.logger.addException(error,true);
    }
  }
}
