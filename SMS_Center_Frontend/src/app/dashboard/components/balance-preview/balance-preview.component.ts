import { Component, OnInit } from '@angular/core';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-balance-preview',
  templateUrl: './balance-preview.component.html',
  styleUrls: ['./balance-preview.component.css']
})
export class BalancePreviewComponent implements OnInit {
  public constructor(
    private logger: LoggerService,
    private apiService: UserApiService
  ) { }

  public sumBalance: number = 0;
  public sumCredit: number = 0;
  public loading: boolean = true;

  public ngOnInit(): void {
    this.fetchBalances();
  }

  public fetchBalances(): void {
    try {
      this.loading = true;
      this.sumBalance = 0;
      this.sumCredit = 0;
      const urlAccount = `Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;
      if (!this.apiService.tokenValidation(new ApiRequestModel(urlAccount))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(urlAccount)).subscribe(
        result => {
          this.logger.addResponseLog(urlAccount, result, `Get All`);
          for (const element of (result || [])) {
            const value = Number(element.clientCredit ?? element.balance ?? element.creditLimit ?? 0) || 0;
            if (element.prepaid === true || element.accountType === 'Prepaid') {
              this.sumBalance += value;
            } else {
              this.sumCredit += value;
            }
          }
          this.loading = false;
        },
        error => {
          this.loading = false;
          this.logger.addError(error, true);
        }
      );
    } catch (error) {
      this.loading = false;
      this.logger.addException(error, true);
    }
  }

  public displayMoney(value: number): string {
    if (this.loading) {
      return '...';
    }
    return Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
}
