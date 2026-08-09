import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { ExcleData, ExcleFinalData } from '../../models/excle-data';
import { DataImportReport } from '../../models/data-import-report';
import { LoggerService } from 'src/app/services/logger.service';

interface ImportTableOption {
  value: string;
  label: string;
  description: string;
}

@Component({
  selector: '.app-data-import.container-xxl.flex-grow-1.p-0',
  templateUrl: './data-import.component.html',
  styleUrls: ['./data-import.component.css']
})
export class DataImportComponent implements OnInit {

  public loading: boolean = false;
  public excleData!: ExcleData;
  public destinationTable: string = '';
  public destinationColumn: any[] = [];
  public level: number = 1;
  public excleFinalData: ExcleFinalData = new ExcleFinalData();
  public finalReport: DataImportReport = new DataImportReport();
  public importError: string = '';

  public tableOptions: ImportTableOption[] = [
    { value: 'Contact', label: 'Contacts', description: 'Recipients for SMS campaigns' },
    { value: 'ContactGroup', label: 'Contact Groups', description: 'Audience groups and segments' },
    { value: 'Carrier', label: 'Carriers', description: 'Vendor/operator gateways' },
    { value: 'Product', label: 'Products', description: 'SMS products and services' },
    { value: 'SmsChannel', label: 'SMS Channels', description: 'SMPP/HTTP connector definitions' },
    { value: 'RoutingRules', label: 'Routing Rules', description: 'Route priority and carrier choice' }
  ];

  public constructor(
    private logger: LoggerService,
    private apiService: UserApiService
  ) {}

  ngOnInit(): void {}

  public receiveExcel(data: ExcleData): void {
    this.excleData = data;
    this.destinationColumn = [];
    this.excleFinalData = new ExcleFinalData();
    this.finalReport = new DataImportReport();
    this.importError = '';
  }

  public hasExcel(): boolean {
    return !!this.excleData && this.excleData.excelHeader?.length > 0 && this.excleData.excleBody?.length > 0;
  }

  public goToLevel(target: number): void {
    if (target <= this.level) {
      this.level = target;
    }
  }

  public nextFromFile(): void {
    if (!this.hasExcel()) {
      this.importError = 'Please upload an Excel file first.';
      return;
    }
    this.importError = '';
    this.level = 2;
  }

  public getEntity(): void {
    if (!this.destinationTable) {
      return;
    }
    this.loading = true;
    this.importError = '';
    this.apiService.getEntity(new ApiRequestModel(`/${this.destinationTable}`)).subscribe(
      result => {
        this.logger.addResponseLog(this.destinationTable, result, `Get Entity`);
        const fields = result?.[0]?.fields || [];
        this.destinationColumn = fields
          .filter(current => current.isPrivate == false && current.noEditable == false)
          .map(current => ({
            friendlyName: current.friendlyName,
            fieldName: current.fieldName,
            label: current.label || current.friendlyName || current.fieldName,
            isMap: false,
            sourceColumn: '',
            required: current.ismAndaTory || false,
            datatype: current.fieldDatatype || 'String'
          }));
        this.autoMapColumns();
        this.loading = false;
      },
      error => {
        this.logger.addError(error, false);
        this.importError = 'Could not load destination table metadata.';
        this.loading = false;
      }
    );
  }

  private normalize(value: string): string {
    return (value || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  public autoMapColumns(): void {
    if (!this.hasExcel()) {
      return;
    }
    const headers = this.excleData.excelHeader.map((h: any) => this.normalize(String(h)));
    this.destinationColumn.forEach(column => {
      const candidates = [column.fieldName, column.friendlyName, column.label].map(value => this.normalize(value));
      const index = headers.findIndex(header => candidates.includes(header));
      if (index >= 0) {
        column.isMap = true;
        column.sourceColumn = index;
      }
    });
  }

  public mappedCount(): number {
    return this.destinationColumn.filter(current => current.isMap && current.sourceColumn !== '').length;
  }

  public canMap(): boolean {
    return this.hasExcel() && !!this.destinationTable && this.mappedCount() > 0;
  }

  private coerceValue(value: any, datatype: string): any {
    if (value === undefined || value === null || value === '') {
      return null;
    }
    const type = (datatype || '').toLowerCase();
    if (type.includes('integer')) {
      const parsed = parseInt(value, 10);
      return isNaN(parsed) ? null : parsed;
    }
    if (type.includes('double') || type.includes('decimal') || type.includes('float')) {
      const parsed = parseFloat(value);
      return isNaN(parsed) ? null : parsed;
    }
    if (type.includes('boolean')) {
      const text = String(value).toLowerCase();
      return ['true', '1', 'yes', 'active'].includes(text);
    }
    return value;
  }

  public mapFinalTable(): void {
    if (!this.canMap()) {
      this.importError = 'Select a table and map at least one column.';
      return;
    }

    this.excleFinalData.excelHeader = this.destinationColumn.filter(current => current.isMap && current.sourceColumn !== '');
    this.excleFinalData.excleBody = [];

    for (let index = 0; index < this.excleData.excleBody.length; index++) {
      const sourceRow = this.excleData.excleBody[index];
      const destinationRow: any = {};
      for (let column of this.excleFinalData.excelHeader) {
        const sourceIndex = Number(column.sourceColumn);
        destinationRow[column.fieldName] = this.coerceValue(sourceRow[sourceIndex], column.datatype);
      }
      if (Object.values(destinationRow).some(value => value !== null && value !== undefined && String(value).trim() !== '')) {
        this.excleFinalData.excleBody.push(destinationRow);
      }
    }

    if (this.excleFinalData.excleBody.length === 0) {
      this.importError = 'No valid rows were found after mapping.';
      return;
    }

    this.importError = '';
    this.level = 3;
  }

  public acceptFinal(): void {
    try {
      this.loading = true;
      this.level = 4;
      this.finalReport = new DataImportReport();
      const url = `${this.destinationTable}/array`;
      this.apiService.postItem(new ApiRequestModel(url, this.excleFinalData.excleBody)).subscribe(
        result => {
          this.loading = false;
          this.finalReport.isSuccess = true;
          this.finalReport.recordFileCount = result?.length || this.excleFinalData.excleBody.length;
          this.finalReport.resultAnswer = result || [];
        },
        error => {
          this.loading = false;
          this.finalReport.isSuccess = false;
          this.finalReport.errorMessage = typeof error === 'string' ? error : (error?.error?.detail || error?.message || JSON.stringify(error));
        }
      );
    } catch (error) {
      this.loading = false;
      this.finalReport.isSuccess = false;
      this.finalReport.errorMessage = String(error);
      this.logger.addException(error, false);
    }
  }

  public resetImport(): void {
    this.level = 1;
    this.destinationTable = '';
    this.destinationColumn = [];
    this.excleFinalData = new ExcleFinalData();
    this.finalReport = new DataImportReport();
    this.importError = '';
  }
}
