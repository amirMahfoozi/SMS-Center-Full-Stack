import { Component, EventEmitter, Input, Output } from '@angular/core';

import * as XLSX from 'xlsx';
import { ExcleData } from '../../models/excle-data';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';

type AOA = any[][];

@Component({
  selector: 'app-read-excel',
  templateUrl: './read-excel.component.html',
  styleUrls: ['./read-excel.component.css']
})
export class ReadExcelComponent {

  public loading: boolean = false;

  @Output() excleDataEvent = new EventEmitter<ExcleData>();

  public excleData: ExcleData = new ExcleData([], []);

  wopts: XLSX.WritingOptions = { bookType: 'xlsx', type: 'array' };
  fileName: string = 'SheetJS.xlsx';
  public file: any = null; 

	@Input() shortLink!: string;

	@Output() childEvent = new EventEmitter();

  public constructor(		private apiService: UserApiService
		, private logger: LoggerService){

  }

  onFileChange(evt: any) {
    try {
      this.loading = true;
      this.excleData = new ExcleData([], []);

      const target: DataTransfer = <DataTransfer>(evt.target);
      if (!target.files || target.files.length !== 1) {
        this.loading = false;
        throw new Error('Cannot use multiple files');
      }

      const file: File = target.files[0];

      // Upload is optional for the import wizard; local parsing is what drives
      // mapping/preview.  If the backend stores the file, we keep the link.
      try {
        const apirequest = new ApiRequestModel(`File/upload`);
        this.apiService.uploadFile(apirequest, file).subscribe(
          result => {
            if (result?.fileName) {
              this.shortLink = this.apiService.generateFileUrl(result.fileName);
              this.childEvent.emit(this.shortLink);
            }
          },
          error => {
            if (error?.status == 200 && error?.error?.text) {
              this.shortLink = this.apiService.generateFileUrl(error.error.text);
              this.childEvent.emit(this.shortLink);
            }
            // Upload failure must not block the local Excel import.
          }
        );
      } catch (_uploadError) { }

      const reader: FileReader = new FileReader();
      reader.onload = (e: any) => {
        const bstr: string = e.target.result;
        const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });
        const wsname: string = wb.SheetNames[0];
        const ws: XLSX.WorkSheet = wb.Sheets[wsname];
        const rows: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' }) as any[][];

        let saveHeader = false;
        for (let index = 0; index < rows.length; index++) {
          const row = rows[index];
          if (!row || row.every(value => value === null || value === undefined || String(value).trim() === '')) {
            continue;
          }
          if (!saveHeader) {
            this.excleData.excelHeader = row.map(value => String(value || '').trim());
            saveHeader = true;
            continue;
          }
          this.excleData.excleBody.push(row.map(value => value === undefined ? '' : value));
        }

        this.loading = false;
        this.excleDataEvent.emit(this.excleData);
      };
      reader.onerror = () => {
        this.loading = false;
        this.logger.addError('Could not read Excel file', true);
      };
      reader.readAsBinaryString(file);
    } catch (error) {
      this.loading = false;
      this.logger.addException(error, true);
    }
  }

  export(): void {
    /* generate worksheet */
    const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(this.excleData.excleBody);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
    XLSX.writeFile(wb, this.fileName);
  }

  public deleteTable(){
    this.excleData = new ExcleData([], []);
    this.shortLink = "";
    this.excleDataEvent.emit(this.excleData);
  }

}
