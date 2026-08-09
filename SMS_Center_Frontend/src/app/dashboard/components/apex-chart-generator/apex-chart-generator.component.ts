import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ChartModel, ChartStandardModel } from '../../models/chart-model';
import { UserApiService } from '../../services/user-api.service';
import { ChartService } from '../../services/chart.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import * as ChartData from '../../../../assets/dashboard/ChartData.json';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-apex-chart-generator',
  templateUrl: './apex-chart-generator.component.html',
  styleUrls: ['./apex-chart-generator.component.css']
})

export class ApexChartGeneratorComponent {
  public chartOptions: any;
  public loading: boolean = true;
  public close: boolean = false;
  public backendDataStandart!: ChartStandardModel;
  public chartData: any = ChartData;

  @Input() chartType!: string;

  @Input() backendValue!: ChartModel;

  @Input() title!: string;

  @Input() containerId!: number;

  @Output("removeChart") removeChart: EventEmitter<any> = new EventEmitter();

  constructor(
    private logger: LoggerService
    , private apiService: UserApiService
    , private charService: ChartService
  ) {

    this.loading = true;

  }

  public ngOnInit(): void {
    if (!this.chartType) {
      this.chartType = 'LineChart';
    }
    this.fetchData();
  }

  public fetchData() {
    try {
      if (this.backendValue == null) {
        this.logger.addError(`input of chart line component is empty....!!`,false);
        return;
      }
      this.loading = true;
      let url = `queryBase/interval?field=${this.backendValue.field}&tbl=${this.backendValue.table}&period=${this.backendValue.period}&interval=${this.backendValue.interval}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
        (result) => {
          if (result.length==0) {
            this.loading = false;
            return;
          }
          this.logger.addResponseLog(url, result, `Get Witout Page`);
          this.backendDataStandart = this.charService.customizeData(this.backendValue, result);
          this.chartOptions = this.charService.getOption(this.chartType, this.backendDataStandart);
          this.loading = false;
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

  public changeChartType(chartType: string) {
    try {
      this.loading = true;
      this.chartType = chartType;
      this.fetchData();
    } catch (error) {
      this.logger.addException(error,true);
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

  public closeContainer() {
    let el = document.getElementById(`${this.containerId}`);
    el?.remove();
    this.removeChart.emit(this.containerId);
  }
}
