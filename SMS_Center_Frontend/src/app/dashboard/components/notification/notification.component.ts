import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';

@Component({
  selector: '<notification>',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {

  constructor(
    private logger: LoggerService,
    private apiService: UserApiService
  ) { }

  public loading: boolean = true;
  public apiResponse: any[] = [];
  public unreadCount: number = 0;
  public totalCount: number = 0;
  public summary: any = { critical: 0, warning: 0, info: 0 };

  public ngOnInit(): void {
    this.fetchData();
  }

  public fetchData(): void {
    try {
      this.loading = true;
      const url = `NotificationCenter/?limit=8&include_read=true`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.loading = false;
        return;
      }

      this.apiService.getSingleItem(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get Notification Center`);
            this.apiResponse = result?.items || [];
            this.unreadCount = result?.unread || 0;
            this.totalCount = result?.total || this.apiResponse.length;
            this.summary = result?.summary || { critical: 0, warning: 0, info: 0 };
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

  public markRead(item: any, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (!item || item.seen === true) {
      return;
    }
    const url = `NotificationCenter/${item.id}/read`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          item.seen = true;
          this.unreadCount = Math.max(this.unreadCount - 1, 0);
        },
        error => this.logger.addError(error, true)
      );
  }

  public closeItem(item: any, index: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (!item || !item.id) {
      this.apiResponse.splice(index, 1);
      return;
    }
    const url = `NotificationCenter/${item.id}/archive`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          if (!item.seen) {
            this.unreadCount = Math.max(this.unreadCount - 1, 0);
          }
          this.apiResponse.splice(index, 1);
          this.totalCount = Math.max(this.totalCount - 1, 0);
        },
        error => this.logger.addError(error, true)
      );
  }

  public clearList(): void {
    const url = `NotificationCenter/read-all`;
    this.apiService.postItem(new ApiRequestModel(url, {}))
      .subscribe(
        () => {
          this.apiResponse.forEach(item => item.seen = true);
          this.unreadCount = 0;
          this.summary = { critical: 0, warning: 0, info: 0 };
        },
        error => this.logger.addError(error, true)
      );
  }

  public getSeverityIcon(item: any): string {
    const severity = (item?.severity || item?.type || 'info').toLowerCase();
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

  public getSeverityClass(item: any): string {
    const severity = (item?.severity || item?.type || 'info').toLowerCase();
    return `severity-${severity}`;
  }
}
