import { Component, OnInit } from '@angular/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { UserApiService } from '../../services/user-api.service';
import { LoggerService } from 'src/app/services/logger.service';
import { Router } from '@angular/router';

interface ShortcutItem {
  id?: string;
  title: string;
  shortDescription?: string;
  iconField?: string;
  urlfield: string;
  ownerId?: string;
  orderField?: number;
}

@Component({
  selector: '<quick-link>',
  templateUrl: './quick-link.component.html',
  styleUrls: ['./quick-link.component.css']
})
export class QuickLinkComponent implements OnInit {

  constructor(
    private logger: LoggerService,
    private apiService: UserApiService,
    private router: Router
  ) {}

  public loading: boolean = true;
  public saving: boolean = false;
  public apiResponse: ShortcutItem[] = [];
  public title: string = '';
  public description: string = '';
  public selectedIcon: string = 'bx bx-star';
  public url: string = '';
  public editMode: boolean = false;
  public errorMessage: string = '';

  public iconOptions: string[] = [
    'bx bx-grid-alt', 'bx bx-home', 'bx bx-user', 'bx bx-bell',
    'bx bx-bar-chart-alt-2', 'bx bx-wallet', 'bx bx-upload', 'bx bx-send',
    'bx bx-receipt', 'bx bx-git-branch', 'bx bx-message-rounded-dots', 'bx bx-star'
  ];

  public quickTemplates: ShortcutItem[] = [
    { title: 'Admin Dashboard', shortDescription: 'Operations overview', iconField: 'bx bx-grid-alt', urlfield: '/admindashboard' },
    { title: 'Reports', shortDescription: 'Charts and analytics', iconField: 'bx bx-bar-chart-alt-2', urlfield: '/reportchart' },
    { title: 'Data Import', shortDescription: 'Bulk import records', iconField: 'bx bx-upload', urlfield: '/dataimport' },
    { title: 'Notifications', shortDescription: 'System alerts', iconField: 'bx bx-bell', urlfield: '/notifications' }
  ];

  public ngOnInit(): void {
    this.url = this.router.url || '/admindashboard';
    this.fetchData();
  }

  private currentUserName(): string | null {
    const userName = localStorage.getItem('userName');
    return userName && userName.trim() !== '' ? userName : null;
  }

  public fetchData(): void {
    try {
      this.loading = true;
      this.errorMessage = '';

      const userName = this.currentUserName();
      if (!userName) {
        this.router.navigate(['']);
        return;
      }

      const url = `ShortCut?orderBy=orderField&direction=asc&page=0&size=1000&paginate=false&search=ownerId~${encodeURIComponent(userName)}`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.loading = false;
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url)).subscribe(
        result => {
          this.logger.addResponseLog(url, result, `Get Shortcuts`);
          this.apiResponse = (result || []).sort((a: any, b: any) => (a.orderField || 0) - (b.orderField || 0));
          this.loading = false;
        },
        error => {
          this.logger.addError(error, false);
          this.errorMessage = 'Could not load shortcuts.';
          this.loading = false;
        }
      );
    } catch (e) {
      this.logger.addException(e, false);
      this.errorMessage = 'Shortcut panel failed to load.';
      this.loading = false;
    }
  }

  public fillCurrentPage(): void {
    const currentUrl = this.router.url || '/admindashboard';
    this.url = currentUrl.startsWith('/') ? currentUrl : `/${currentUrl}`;
    if (!this.title) {
      this.title = this.url.replace('/', '').replace(/([A-Z])/g, ' $1').trim() || 'Current page';
    }
    if (!this.description) {
      this.description = 'Quick access to current page';
    }
  }

  public useTemplate(item: ShortcutItem): void {
    this.title = item.title;
    this.description = item.shortDescription || '';
    this.selectedIcon = item.iconField || 'bx bx-star';
    this.url = item.urlfield;
    this.editMode = true;
  }

  public resetForm(): void {
    this.title = '';
    this.description = '';
    this.selectedIcon = 'bx bx-star';
    this.url = this.router.url || '/admindashboard';
    this.editMode = false;
    this.errorMessage = '';
  }

  public normalizeUrl(input: string | undefined): string {
    const clean = (input || '').trim();
    if (!clean) {
      return '/admindashboard';
    }
    return clean.startsWith('/') ? clean : `/${clean}`;
  }

  public canSave(): boolean {
    return !!this.title?.trim() && !!this.url?.trim() && !this.saving;
  }

  public postData(): void {
    try {
      if (!this.canSave()) {
        this.errorMessage = 'Please enter a title and URL.';
        return;
      }

      const userName = this.currentUserName();
      if (!userName) {
        this.router.navigate(['']);
        return;
      }

      this.saving = true;
      this.errorMessage = '';
      const url = `ShortCut`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        this.saving = false;
        return;
      }

      const backendData: any = {
        title: this.title.trim(),
        iconField: this.selectedIcon || 'bx bx-star',
        urlfield: this.normalizeUrl(this.url),
        orderField: (this.apiResponse?.length || 0) + 1,
        shortDescription: this.description || '',
        ownerId: userName,
        status: 'Active'
      };

      this.apiService.postItem(new ApiRequestModel(url, backendData)).subscribe(
        result => {
          this.logger.addResponseLog(url, result, `post shortcut`);
          this.saving = false;
          this.resetForm();
          this.fetchData();
        },
        error => {
          this.logger.addError(error, false);
          this.errorMessage = 'Shortcut could not be saved.';
          this.saving = false;
        }
      );
    } catch (e) {
      this.logger.addException(e, false);
      this.errorMessage = 'Shortcut could not be saved.';
      this.saving = false;
    }
  }

  public deleteItem(itemId: any): void {
    try {
      if (!itemId) {
        return;
      }
      this.loading = true;
      const url = `ShortCut/${itemId}`;

      this.apiService.deleteItem(new ApiRequestModel(url)).subscribe(
        _result => {
          this.fetchData();
        },
        error => {
          if (error?.error?.text === 'Deleted') {
            this.fetchData();
          } else {
            this.logger.addError(error, false);
            this.errorMessage = 'Shortcut could not be deleted.';
            this.loading = false;
          }
        }
      );
    } catch (e) {
      this.logger.addException(e, false);
      this.errorMessage = 'Shortcut could not be deleted.';
      this.loading = false;
    }
  }
}
