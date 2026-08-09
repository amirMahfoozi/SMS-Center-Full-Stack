import { Component, OnInit } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-cartable-page.container-xxl.flex-grow-1.p-0',
  templateUrl: './cartable-page.component.html',
  styleUrls: ['./cartable-page.component.css']
})
export class CartablePageComponent implements OnInit {
  public constructor(
    private logger: LoggerService,
    private apiService: UserApiService,
    private offcanvasService: NgbOffcanvas
  ) {
    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'Cartable';
  }

  public loading: boolean = true;
  public pageConfig: PageConfig;
  public tasks: any[] = [];
  public payments: any[] = [];
  public invoices: any[] = [];
  public accounts: any[] = [];
  public workItems: any[] = [];
  public selectedWorkItem: any;
  public activeFilter: string = 'all';
  private pendingRequests: number = 0;

  public ngOnInit(): void {
    this.fetchData();
  }

  public fetchData(): void {
    this.loading = true;
    this.tasks = [];
    this.payments = [];
    this.invoices = [];
    this.accounts = [];
    this.workItems = [];
    this.selectedWorkItem = null;
    this.pendingRequests = 4;

    this.fetchList('Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=', 'accounts');
    this.fetchList('Cartable?orderBy=createdAt&direction=desc&page=0&size=1000&paginate=false&search=', 'tasks');
    this.fetchList('Payments?orderBy=paidAt&direction=desc&page=0&size=1000&paginate=false&search=', 'payments');
    this.fetchList('Invoice?orderBy=dueDate&direction=asc&page=0&size=1000&paginate=false&search=', 'invoices');
  }

  private fetchList(url: string, target: 'accounts' | 'tasks' | 'payments' | 'invoices'): void {
    try {
      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.finishOneRequest();
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Cartable Page ${target}`);
            if (target === 'accounts') {
              this.accounts = result || [];
            }
            if (target === 'tasks') {
              this.tasks = result || [];
            }
            if (target === 'payments') {
              this.payments = result || [];
            }
            if (target === 'invoices') {
              this.invoices = result || [];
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
    if (this.pendingRequests === 0) {
      this.buildWorkItems();
      this.loading = false;
    }
  }

  private buildWorkItems(): void {
    const taskItems = (this.tasks || [])
      .filter(item => (item.status || '').toLowerCase() !== 'closed')
      .map(item => ({
        id: item.id,
        type: 'workflow',
        icon: 'bx bx-task',
        title: item.title || 'Workflow approval',
        subtitle: item.description || item.module || 'Operational review item',
        status: item.status || 'Open',
        severity: item.priority || 'normal',
        module: item.module || item.source || 'Operations',
        date: item.dueAt || item.createdAt,
        amount: item.amount,
        account: item.accountName || item.assignedTo || 'Back office',
        actionLabel: item.actionLabel || 'Review item',
        route: item.link || item.relatedResource,
        raw: item,
        details: [
          { label: 'Module', value: item.module || 'Operations' },
          { label: 'Source', value: item.source || 'SMS Center' },
          { label: 'Assigned to', value: item.assignedTo || 'Admin' },
          { label: 'Due at', value: this.formatDate(item.dueAt || item.createdAt) }
        ]
      }));

    const paymentItems = (this.payments || [])
      .filter(item => (item.status || '').toLowerCase() !== 'confirmed')
      .map(item => ({
        id: item.id,
        type: 'payment',
        icon: 'bx bx-credit-card',
        title: item.reference || 'Bank payment',
        subtitle: 'Payment waiting for invoice matching or settlement confirmation',
        status: item.status || 'Pending',
        severity: (item.status || '').toLowerCase() === 'failed' ? 'high' : 'medium',
        module: 'Finance',
        date: item.paidAt || item.paymentDate,
        amount: item.amount || item.amountDebited,
        account: this.getAccountName(item.accountId),
        actionLabel: 'Map payment',
        route: '/Payment',
        raw: item,
        details: [
          { label: 'Reference', value: item.reference || item.ref },
          { label: 'Account', value: this.getAccountName(item.accountId) },
          { label: 'Invoice', value: item.invoiceId || 'Not mapped' },
          { label: 'Amount', value: `$${this.money(item.amount || item.amountDebited)}` },
          { label: 'Paid at', value: this.formatDate(item.paidAt || item.paymentDate) }
        ]
      }));

    const invoiceItems = (this.invoices || [])
      .filter(item => (item.status || '').toLowerCase() !== 'paid')
      .map(item => ({
        id: item.id,
        type: 'invoice',
        icon: 'bx bx-receipt',
        title: item.invoiceNumber || 'Invoice',
        subtitle: 'Invoice requires approval, sending or payment follow-up',
        status: item.status || 'Draft',
        severity: (item.status || '').toLowerCase() === 'overdue' ? 'high' : 'normal',
        module: 'Finance',
        date: item.dueDate,
        amount: item.amount,
        account: this.getAccountName(item.accountId),
        actionLabel: 'Review invoice',
        route: '/Invoices',
        raw: item,
        details: [
          { label: 'Invoice number', value: item.invoiceNumber },
          { label: 'Account', value: this.getAccountName(item.accountId) },
          { label: 'Amount', value: `$${this.money(item.amount)}` },
          { label: 'Currency', value: item.currencyId || item.currency || 'USD' },
          { label: 'Due date', value: this.formatDate(item.dueDate) }
        ]
      }));

    this.workItems = [...taskItems, ...paymentItems, ...invoiceItems];
    this.selectedWorkItem = this.filteredItems[0] || this.workItems[0] || null;
  }

  public get filteredItems(): any[] {
    if (this.activeFilter === 'all') {
      return this.workItems;
    }
    return this.workItems.filter(item => item.type === this.activeFilter);
  }

  public get openCount(): number {
    return this.workItems.length;
  }

  public get paymentCount(): number {
    return this.workItems.filter(item => item.type === 'payment').length;
  }

  public get invoiceCount(): number {
    return this.workItems.filter(item => item.type === 'invoice').length;
  }

  public get criticalCount(): number {
    return this.workItems.filter(item => ['critical', 'high'].includes(String(item.severity || '').toLowerCase())).length;
  }

  public setFilter(filter: string): void {
    this.activeFilter = filter;
    this.selectedWorkItem = this.filteredItems[0] || null;
  }

  public selectItem(item: any): void {
    this.selectedWorkItem = item;
  }

  public markDone(item: any): void {
    if (!item) {
      return;
    }
    this.workItems = this.workItems.filter(current => current !== item);
    this.selectedWorkItem = this.filteredItems[0] || this.workItems[0] || null;
  }

  public refresh(): void {
    this.fetchData();
  }

  public getAccountName(accountId: string): string {
    if (!accountId) {
      return 'Not assigned';
    }
    const account = (this.accounts || []).find(current => current.id === accountId);
    return account?.accountName || account?.name || accountId;
  }

  public money(value: any): string {
    const n = Number(value || 0);
    return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  public formatDate(value: any): string {
    if (!value) {
      return 'Not set';
    }
    return String(value).replace(' - ', ' · ');
  }

  public severityClass(value: any): string {
    return `severity-${String(value || 'normal').toLowerCase()}`;
  }

  public openMenuModal(content: any): void {
    try {
      this.offcanvasService.open(content, { position: 'start' });
    } catch (error) {
      this.logger.addException(error, true);
    }
  }
}
