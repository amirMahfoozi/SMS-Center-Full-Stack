// **************************************************
import { Injectable } from '@angular/core';
import * as Setting from '../../../assets/settings.json';
import { UserApiService } from './user-api.service';
import { ChartModel, ChartResponseModel, ChartStandardModel } from '../models/chart-model';
import { LoggerService } from 'src/app/services/logger.service';
// **************************************************

@Injectable({
  providedIn: 'root',
})

export class ChartService {

  public constructor(
    private logger: LoggerService
  ) {

  }

  public setting: any = Setting;

  public getOption(chartType: string, backendResult: ChartStandardModel) {
    try {
      switch (chartType) {
        case "LineChart":
          return this.getLineChartData(backendResult);

        case "ColumnChart":
          return this.getColumnChartData(backendResult);

        case "BarChart":
          return this.getBarChartData(backendResult);

        case "PolarArea":
          return this.getPolarAreaChartData(backendResult);

        default:
          break;
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return null;
  }

  public getLineChartData(backendResult: ChartStandardModel) {
    try {
      let inputDatas: any[] = [];

      for (let index = 0; index < backendResult.values.length; index++) {
        const element = backendResult.values[index];

        inputDatas.push(element.value);
      }

      var chartOptions = {
        series: [
          {
            data: inputDatas
          }
        ],
        chart: {
          height: 350,
          type: "line",
          zoom: {
            enabled: true
          }
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          curve: "straight"
        },
        grid: {
          row: {
            colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
            opacity: 0.5
          }
        },
        xaxis: {
          categories: backendResult.titles
        }
      };
      return chartOptions;
    } catch (error) {
      
      this.logger.addException(error,true);
      return null;
    }
  }

  public getColumnChartData(backendResult: ChartStandardModel) {
    try {
      let inputDatas: any[] = [];

      for (let index = 0; index < backendResult.values.length; index++) {
        const element = backendResult.values[index];

        inputDatas.push(element.value);
      }

      var chartOptions = {
        series: [
          {
            name: "Value",
            data: inputDatas
          }
        ],
        annotations: {
          points: [
            {
              x: "Bananas",
              seriesIndex: 0,
              label: {
                borderColor: "#775DD0",
                offsetY: 0,
                style: {
                  color: "#fff",
                  background: "#775DD0"
                },
                text: "Bananas are good"
              }
            }
          ]
        },
        chart: {
          height: 350,
          type: "bar",
          zoom: {
            enabled: true
          }
        },
        plotOptions: {
          bar: {
            columnWidth: "50%",
            endingShape: "rounded"
          }
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          width: 2
        },

        grid: {
          row: {
            colors: ["#fff", "#f2f2f2"]
          }
        },
        xaxis: {
          labels: {
            rotate: -45
          },
          categories: backendResult.titles,
          tickPlacement: "on"
        },

        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "horizontal",
            shadeIntensity: 0.25,
            gradientToColors: undefined,
            inverseColors: true,
            opacityFrom: 0.85,
            opacityTo: 0.85,
            stops: [50, 0, 100]
          }
        }
      };;
      console.log(JSON.stringify(chartOptions))
      return chartOptions;
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return null;
  }

  public getBarChartData(backendResult: ChartStandardModel) {
    try {
      let inputDatas: any[] = [];

      for (let index = 0; index < backendResult.values.length; index++) {
        const element = backendResult.values[index];

        inputDatas.push(element.value);
      }

      var chartOptions = {
        series: [
          {
            name: "Value",
            data: inputDatas
          }
        ],
        chart: {
          type: "bar",
          height: 350,
          zoom: {
            enabled: true
          }
        },
        plotOptions: {
          bar: {
            horizontal: true
          }
        },
        dataLabels: {
          enabled: false
        },
        xaxis: {
          categories: backendResult.titles
        }
      };
      console.log(JSON.stringify(chartOptions))
      return chartOptions;
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return null;
  }

  public getPolarAreaChartData(backendResult: ChartStandardModel) {
    try {
      let inputDatas: any[] = [];
      let inputTitle: any[] = [];
      let inputColor: string[] = [];

      for (let index = 0; index < backendResult.values.length; index++) {
        const element = backendResult.values[index];

          inputDatas.push(element.value);
          inputTitle.push(backendResult.titles[index]);
          inputColor.push("#1ab7ea");
      }

      var chartOptions = {
        series : inputDatas,
        labels: inputTitle, 
        chart: {
          type: "polarArea",
          toolbar: {
            show: true,
            offsetX: 0,
            offsetY: 0,
            tools: {
              download: true,
              selection: true,
              zoom: true,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset: true,
              customIcons: []
            },
            export: {
              csv: {
                filename: undefined,
                columnDelimiter: ',',
                headerCategory: 'category',
                headerValue: 'value',
                dateFormatter(timestamp) {
                  return new Date(timestamp).toDateString()
                }
              },
              svg: {
                filename: undefined,
              },
              png: {
                filename: undefined,
              }
            },
            autoSelected: 'zoom' 
          },
        },
        stroke: {
          colors: ["#fff"]
        },
        fill: {
          opacity: 0.8
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }
        ]
      };
      console.log(JSON.stringify(chartOptions))
      return chartOptions;
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return null;
  }

  public customizeData(chartModel: ChartModel, resultNoModel: any): ChartStandardModel {
    var resultData: ChartStandardModel = new ChartStandardModel([], []);
    try {

      resultData.values = this.modelingResult(resultNoModel, chartModel);
      resultData.titles = this.generateTitle(chartModel);

    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return resultData;
  }

  private modelingResult(result: any, chartModel?: ChartModel): ChartResponseModel[] {
    var resultList: ChartResponseModel[] = [];

    try {
      const selectedField = chartModel && chartModel.field ? chartModel.field.toLowerCase() : 'partnumber';
      const selectedSumKey = `sum(${selectedField}field)`;

      for (let index = 0; index < result.length; index++) {
        const element = result[index];
        let value = element[selectedSumKey];

        if (value === null || value === undefined) {
          value = element['sum(partnumberfield)'];
        }
        if (value === null || value === undefined) {
          value = element['value'];
        }
        if (value === null || value === undefined) {
          value = element['cnt'];
        }
        if (value === null || value === undefined) {
          const numericKey = Object.keys(element).find((key) => typeof element[key] === 'number');
          value = numericKey ? element[numericKey] : 0;
        }

        resultList.push(new ChartResponseModel(value));
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }

    return resultList;
  }

  private generateTitle(chartModel: ChartModel): string[] {
    try {
      if (chartModel.interval == `1d`
        && chartModel.period == `7d`) {
        return this.generateWeeklyTitle();
      }

      if (chartModel.interval == `1h`
        && chartModel.period == `1d`) {
        return this.generateDayHours();
      }

      if (chartModel.interval == `1d`
        && chartModel.period == `30d`) {
        return this.generateMonthDays();
      }

      if (chartModel.interval == `30d`
        && chartModel.period == `365d`) {
        return this.generateYearMonth();
      }

    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return [];
  }

  private generateWeeklyTitle(): string[] {
    var result: string[] = []
    try {
      var toDate = new Date();

      for (let index = toDate.getDay(); result.length < 8; index++) {

        const element = this.setting.weekDay[index].symbolEn;
        result.push(element);

        if (index == 6) {
          index = -1;
          continue;
        }

        if (result.length == 8) {
          break;
        }
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return result;
  }

  private generateDayHours(): string[] {
    var result: string[] = []
    try {
      var thisHours = new Date().getHours();

      for (let index = 0; index < 25; index++) {

        result.push(thisHours.toString());

        thisHours--;

        if (thisHours < 0) {
          thisHours = 23;
        }
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return result;
  }

  private generateMonthDays(): string[] {
    var result: string[] = []
    try {
      var thisDay = new Date();

      for (let index = 0; index < 31; index++) {

        result.push(thisDay.getDate().toString());

        thisDay.setDate(thisDay.getDate() - 1);
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return result;
  }

  private generateYearMonth(): string[] {
    var result: string[] = []
    try {
      var thisDay = new Date();

      for (let index = 0; index < 13; index++) {

        result.push(this.setting.gregorianMonth[thisDay.getMonth()].symbolEn);

        var testMonth = thisDay.getMonth();
        thisDay.setMonth(thisDay.getMonth() - 1);
        if (testMonth == thisDay.getMonth()) {
          thisDay.setMonth(thisDay.getMonth() - 1);
        }
      }
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    return result;
  }
}