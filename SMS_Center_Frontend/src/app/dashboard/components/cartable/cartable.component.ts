import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: 'app-cartable',
  templateUrl: './cartable.component.html',
  styleUrls: ['./cartable.component.css']
})
export class CartableComponent implements OnInit {

  constructor(
    private logger: LoggerService,
    private apiService: UserApiService
  ) { }

  public loading: boolean = true;
  public payments: any[] = [];
  public invoices: any[] = [];
  public tasks: any[] = [];
  private pendingRequests: number = 0;

  public ngOnInit(): void {
    this.fetchData();
  }

  public fetchData(): void {
    this.loading = true;
    this.payments = [];
    this.invoices = [];
    this.tasks = [];
    this.pendingRequests = 3;

    this.fetchList('Cartable?orderBy=createdAt&direction=desc&page=0&size=1000&paginate=false&search=', 'tasks');
    this.fetchList('Payments?orderBy=paidAt&direction=desc&page=0&size=1000&paginate=false&search=', 'payments');
    this.fetchList('Invoice?orderBy=dueDate&direction=asc&page=0&size=1000&paginate=false&search=', 'invoices');
  }

  private fetchList(url: string, target: 'tasks' | 'payments' | 'invoices'): void {
    try {
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.finishOneRequest();
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Cartable ${target}`);
            if (target === 'tasks') {
              this.tasks = (result || []).filter(item => (item.status || '').toLowerCase() !== 'closed').slice(0, 4);
            }
            if (target === 'payments') {
              this.payments = (result || []).filter(item => (item.status || '').toLowerCase() !== 'confirmed').slice(0, 3);
            }
            if (target === 'invoices') {
              this.invoices = (result || []).filter(item => (item.status || '').toLowerCase() !== 'paid').slice(0, 3);
            }
            this.finishOneRequest();
          },
          error => {
            this.finishOneRequest();
            this.logger.addError(error, true);
          }
        );
    } catch (e) {
      this.finishOneRequest();
      this.logger.addException(e, true);
    }
  }

  private finishOneRequest(): void {
    this.pendingRequests = Math.max(this.pendingRequests - 1, 0);
    this.loading = this.pendingRequests > 0;
  }

  public get totalCount(): number {
    return (this.tasks?.length || 0) + (this.payments?.length || 0) + (this.invoices?.length || 0);
  }

  public closeItem(listName: 'tasks' | 'payments' | 'invoices', index: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (listName === 'tasks') {
      this.tasks.splice(index, 1);
    }
    if (listName === 'payments') {
      this.payments.splice(index, 1);
    }
    if (listName === 'invoices') {
      this.invoices.splice(index, 1);
    }
  }

  public clearList(): void {
    this.tasks = [];
    this.payments = [];
    this.invoices = [];
  }

  public money(value: any): string {
    const n = Number(value || 0);
    return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  public shortDate(value: any): string {
    if (!value) {
      return 'Not set';
    }
    return String(value).replace(' - ', ' · ');
  }
}
