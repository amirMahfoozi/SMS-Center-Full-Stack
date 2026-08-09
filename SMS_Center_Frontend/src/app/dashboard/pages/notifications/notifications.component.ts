import { Component, OnInit } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '.app-notifications.container-xxl.flex-grow-1.p-0',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  public constructor(
    private logger: LoggerService,
    private apiService: UserApiService,
    private offcanvasService: NgbOffcanvas
  ) {
    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'Notifications';
  }

  public loading: boolean = true;
  public pageConfig: PageConfig;
  public allNotifications: any[] = [];
  public selectedNotification: any;
  public selectedIndex: number = 0;
  public activeFilter: string = 'all';
  public summary: any = { critical: 0, warning: 0, info: 0 };

  public ngOnInit(): void {
    this.fetchData();
  }

  public fetchData(): void {
    try {
      this.selectedNotification = null;
      this.loading = true;

      const url = `NotificationCenter/?limit=50&include_read=true`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.loading = false;
        return;
      }

      this.apiService.getSingleItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Notification Center Page`);
            this.allNotifications = result?.items || [];
            this.summary = result?.summary || { critical: 0, warning: 0, info: 0 };
            this.selectedNotification = this.filteredNotifications[0] || this.allNotifications[0] || null;
            this.selectedIndex = 0;
            this.loading = false;
          },
          error => {
            this.loading = false;
            this.logger.addError(error, true);
          }
        );
    } catch (e) {
      this.loading = false;
      this.logger.addException(e, true);
    }
  }

  public get unreadNotifications(): any[] {
    return this.allNotifications.filter(item => !item.seen);
  }

  public get filteredNotifications(): any[] {
    if (this.activeFilter === 'unread') {
      return this.unreadNotifications;
    }
    if (this.activeFilter === 'critical') {
      return this.allNotifications.filter(item => ['critical', 'error'].includes(String(item.severity || '').toLowerCase()));
    }
    if (this.activeFilter === 'warning') {
      return this.allNotifications.filter(item => String(item.severity || '').toLowerCase() === 'warning');
    }
    return this.allNotifications;
  }

  public get criticalCount(): number {
    return this.allNotifications.filter(item => ['critical', 'error'].includes(String(item.severity || '').toLowerCase())).length;
  }

  public get warningCount(): number {
    return this.allNotifications.filter(item => String(item.severity || '').toLowerCase() === 'warning').length;
  }

  public setFilter(filter: string): void {
    this.activeFilter = filter;
    this.selectedNotification = this.filteredNotifications[0] || null;
    this.selectedIndex = 0;
  }

  public openNotification(item: any, index: number): void {
    this.selectedNotification = item;
    this.selectedIndex = index;
  }

  public markRead(item?: any): void {
    const target = item || this.selectedNotification;
    if (!target || target.seen === true) {
      return;
    }
    const url = `NotificationCenter/${target.id}/read`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          target.seen = true;
        },
        error => this.logger.addError(error, true)
      );
  }

  public markAllRead(): void {
    const url = `NotificationCenter/read-all`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          this.allNotifications.forEach(item => item.seen = true);
          this.summary = { critical: 0, warning: 0, info: 0 };
        },
        error => this.logger.addError(error, true)
      );
  }

  public archive(item?: any): void {
    const target = item || this.selectedNotification;
    if (!target) {
      return;
    }
    const url = `NotificationCenter/${target.id}/archive`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          this.allNotifications = this.allNotifications.filter(current => current.id !== target.id);
          this.selectedNotification = this.filteredNotifications[0] || this.allNotifications[0] || null;
        },
        error => this.logger.addError(error, true)
      );
  }

  public openMenuModal(content: any): void {
    try {
      this.offcanvasService.open(content, { position: 'start' });
    } catch (error) {
      this.logger.addException(error, true);
    }
  }

  public severityIcon(item: any): string {
    const severity = String(item?.severity || 'info').toLowerCase();
    if (severity === 'critical' || severity === 'error') {
      return 'bx bx-error-circle';
    }
    if (severity === 'warning') {
      return 'bx bx-error';
    }
    if (severity === 'success') {
      return 'bx bx-check-circle';
    }
    return 'bx bx-info-circle';
  }

  public severityClass(item: any): string {
    return `severity-${String(item?.severity || 'info').toLowerCase()}`;
  }

  public displayDate(value: any): string {
    if (!value) {
      return 'Not set';
    }
    return String(value).replace(' - ', ' · ');
  }
}
