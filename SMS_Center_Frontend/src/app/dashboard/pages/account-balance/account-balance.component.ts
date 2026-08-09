import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { UserApiService } from '../../services/user-api.service';

@Component({
  selector: 'app-account-balance.container-xxl.flex-grow-1.p-0',
  templateUrl: './account-balance.component.html',
  styleUrls: ['./account-balance.component.css']
})
export class AccountBalanceComponent implements OnInit {
  public loading = true;
  public saving = false;
  public accounts: any[] = [];
  public selectedAccountId = '';
  public amount = 250;
  public method = 'Bank transfer';
  public note = '';
  public successMessage = '';
  public errorMessage = '';

  public constructor(
    private apiService: UserApiService,
    private logger: LoggerService
  ) { }

  public ngOnInit(): void {
    this.fetchAccounts();
  }

  public fetchAccounts(): void {
    this.loading = true;
    const url = 'Accountent?orderBy=name&direction=asc&page=0&size=1000&paginate=false&search=';
    if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
      return;
    }
    this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
      result => {
        this.accounts = (result || []).map(item => ({
          ...item,
          clientCredit: this.balanceOf(item)
        }));
        this.selectedAccountId = this.accounts[0]?.id || '';
        this.loading = false;
      },
      error => {
        this.loading = false;
        this.logger.addError(error, true);
      }
    );
  }

  public get selectedAccount(): any {
    return this.accounts.find(item => item.id === this.selectedAccountId) || this.accounts[0];
  }

  public balanceOf(account: any): number {
    return Number(account?.clientCredit ?? account?.balance ?? account?.creditLimit ?? 0) || 0;
  }

  public totalBalance(): number {
    return this.accounts.reduce((sum, item) => sum + this.balanceOf(item), 0);
  }

  public totalCreditLimit(): number {
    return this.accounts.reduce((sum, item) => sum + Number(item.creditLimit || 0), 0);
  }

  public money(value: any): string {
    return Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  public topUp(): void {
    this.successMessage = '';
    this.errorMessage = '';

    const account = this.selectedAccount;
    const numericAmount = Number(this.amount);
    if (!account || !account.id || !numericAmount || numericAmount <= 0) {
      this.errorMessage = 'Enter a valid amount and select an account.';
      return;
    }

    this.saving = true;
    const newBalance = this.balanceOf(account) + numericAmount;
    const patchUrl = `Accountent/${account.id}`;

    this.apiService.patchItem(new ApiRequestModel(patchUrl, {
      clientCredit: newBalance,
      balance: newBalance,
      status: 'Active'
    })).subscribe(
      () => {
        const paymentPayload = {
          reference: `TOPUP-${Date.now()}`,
          accountId: account.id,
          amount: numericAmount,
          paidAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          status: 'Confirmed',
          method: this.method,
          description: this.note || 'Balance top-up request'
        };
        this.apiService.postItem(new ApiRequestModel('Payments', paymentPayload)).subscribe(
          () => {
            account.clientCredit = newBalance;
            account.balance = newBalance;
            this.successMessage = 'Balance updated successfully.';
            this.saving = false;
          },
          error => {
            account.clientCredit = newBalance;
            account.balance = newBalance;
            this.successMessage = 'Balance updated successfully.';
            this.saving = false;
            this.logger.addError(error, false);
          }
        );
      },
      error => {
        this.saving = false;
        this.errorMessage = 'Could not update the selected account balance.';
        this.logger.addError(error, true);
      }
    );
  }
}
