import { Component, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { UserApiService } from '../../services/user-api.service';

@Component({
  selector: 'app-admin-dashboard.container-xxl.flex-grow-1.p-0',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  public loading: boolean = true;
  public errorMessage: string = '';
  public dashboard: any = this.getFallbackDashboard();

  public trafficOptions: any = {};
  public statusOptions: any = {};
  public carrierOptions: any = {};
  public revenueOptions: any = {};
  private themeObserver?: MutationObserver;

  public constructor(
    private apiService: UserApiService,
    private logger: LoggerService,
    private translate: TranslateService
  ) { }

  public ngOnInit(): void {
    this.fetchDashboard();
    this.startThemeObserver();
  }

  public ngOnDestroy(): void {
    if (this.themeObserver) {
      this.themeObserver.disconnect();
    }
  }

  public fetchDashboard(): void {
    this.loading = true;
    this.errorMessage = '';

    if (!this.apiService.tokenValidation(new ApiRequestModel('DashboardStats'))) {
      return;
    }

    this.apiService.getSingleItem(new ApiRequestModel('DashboardStats')).subscribe(
      (result: any) => {
        this.dashboard = result;
        this.prepareCharts();
        this.loading = false;
      },
      (error: any) => {
        this.logger.addException(error, true);
        this.errorMessage = 'Dashboard analytics endpoint is not available. Showing local operational fallback data.';
        this.dashboard = this.getFallbackDashboard();
        this.prepareCharts();
        this.loading = false;
      }
    );
  }

  public formatValue(value: any): string {
    if (value === null || value === undefined) {
      return '-';
    }
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
    }
    return String(value);
  }

  public formatMoney(value: any): string {
    if (value === null || value === undefined || value === '') {
      return '-';
    }
    if (typeof value === 'number') {
      return `$${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)}`;
    }
    return String(value);
  }

  public toneClass(tone: string): string {
    return `tone-${tone || 'primary'}`;
  }

  public statusClass(status: string): string {
    return `status-${String(status || 'default').toLowerCase().replace(/\s+/g, '-')}`;
  }

  private tr(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    const text = String(value);
    const translated = this.translate.instant(text);
    return translated || text;
  }

  private translateSeries(series: any[]): any[] {
    return (series || []).map((item: any) => ({ ...item, name: this.tr(item.name) }));
  }


  private isDarkTheme(): boolean {
    const root = document.documentElement;
    const body = document.body;
    return root.classList.contains('dark-style') ||
      root.classList.contains('dark-layout') ||
      body.classList.contains('dark-style') ||
      body.classList.contains('dark-layout') ||
      !!document.querySelector('.dark-style, .dark-layout');
  }

  private chartTheme(): any {
    const dark = this.isDarkTheme();
    return {
      label: dark ? '#aeb9d3' : '#697a8d',
      legend: dark ? '#d6deef' : '#566a7f',
      grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(67,89,113,0.14)',
      tooltip: dark ? 'dark' : 'light',
      donut: dark ? '#d6deef' : '#566a7f'
    };
  }

  private startThemeObserver(): void {
    if (this.themeObserver || typeof MutationObserver === 'undefined') {
      return;
    }

    this.themeObserver = new MutationObserver(() => {
      if (!this.loading) {
        this.prepareCharts();
      }
    });

    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    this.themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  }

  private prepareCharts(): void {
    const rawTraffic = this.dashboard.traffic || { categories: [], series: [] };
    const rawStatus = this.dashboard.status || { labels: [], series: [] };
    const rawCarriers = this.dashboard.carriers || { categories: [], series: [] };
    const rawRevenue = this.dashboard.revenue || { categories: [], series: [] };

    const traffic = {
      categories: (rawTraffic.categories || []).map((item: any) => this.tr(item)),
      series: this.translateSeries(rawTraffic.series || [])
    };
    const status = {
      labels: (rawStatus.labels || []).map((item: any) => this.tr(item)),
      series: rawStatus.series || []
    };
    const carriers = {
      categories: (rawCarriers.categories || []).map((item: any) => this.tr(item)),
      series: this.translateSeries(rawCarriers.series || [])
    };
    const revenue = {
      categories: (rawRevenue.categories || []).map((item: any) => this.tr(item)),
      series: this.translateSeries(rawRevenue.series || [])
    };

    const theme = this.chartTheme();

    this.trafficOptions = {
      series: traffic.series,
      chart: { type: 'area', height: 330, toolbar: { show: false }, zoom: { enabled: false } },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 3 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 0.6, opacityFrom: 0.35, opacityTo: 0.05, stops: [0, 90, 100] } },
      xaxis: { categories: traffic.categories, labels: { style: { colors: theme.label } } },
      yaxis: { labels: { style: { colors: theme.label } } },
      legend: { labels: { colors: theme.legend } },
      grid: { borderColor: theme.grid },
      tooltip: { theme: theme.tooltip }
    };

    this.statusOptions = {
      series: status.series,
      labels: status.labels,
      chart: { type: 'donut', height: 320 },
      stroke: { width: 0 },
      legend: { position: 'bottom', labels: { colors: theme.legend } },
      dataLabels: { enabled: true },
      plotOptions: { pie: { donut: { size: '68%', labels: { show: true, name: { color: theme.donut }, value: { color: theme.donut }, total: { show: true, label: this.tr('DLR Health'), color: theme.donut } } } } },
      tooltip: { theme: theme.tooltip, y: { formatter: (val: number) => `${val}%` } }
    };

    this.carrierOptions = {
      series: carriers.series,
      chart: { type: 'bar', height: 320, toolbar: { show: false } },
      plotOptions: { bar: { horizontal: true, borderRadius: 7 } },
      dataLabels: { enabled: false },
      xaxis: { categories: carriers.categories, labels: { style: { colors: theme.label } } },
      yaxis: { labels: { style: { colors: theme.legend } } },
      grid: { borderColor: theme.grid },
      tooltip: { theme: theme.tooltip }
    };

    this.revenueOptions = {
      series: revenue.series,
      chart: { type: 'bar', height: 320, toolbar: { show: false } },
      plotOptions: { bar: { columnWidth: '45%', borderRadius: 6 } },
      dataLabels: { enabled: false },
      xaxis: { categories: revenue.categories, labels: { style: { colors: theme.label } } },
      yaxis: { labels: { style: { colors: theme.label } } },
      legend: { labels: { colors: theme.legend } },
      grid: { borderColor: theme.grid },
      tooltip: { theme: theme.tooltip }
    };
  }

  private getFallbackDashboard(): any {
    return {
      generatedAt: '',
      kpis: [
        { label: 'Submitted SMS', value: 5234700, unit: 'messages', trend: '+12.8%', description: 'Total traffic this year', icon: 'bx bx-send', tone: 'primary' },
        { label: 'Delivered SMS', value: 5047100, unit: 'messages', trend: '+11.4%', description: 'Positive delivery reports', icon: 'bx bx-check-circle', tone: 'success' },
        { label: 'Delivery Rate', value: 96.42, unit: '%', trend: '+0.9%', description: 'Delivered / submitted', icon: 'bx bx-pulse', tone: 'info' },
        { label: 'Gross Margin', value: 49240, unit: 'USD', trend: '+18.3%', description: 'Revenue minus vendor cost', icon: 'bx bx-trending-up', tone: 'warning' },
        { label: 'Queued / Failed', value: '3840 / 12640', unit: '', trend: '-4.2%', description: 'Backlog and failures', icon: 'bx bx-error-circle', tone: 'danger' },
        { label: 'Active Routes', value: 18, unit: 'routes', trend: '+3', description: 'Enabled routes', icon: 'bx bx-git-branch', tone: 'purple' }
      ],
      traffic: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        series: [
          { name: 'Submitted', data: [318000, 336500, 352000, 371000, 394500, 421000, 448200, 463000, 482500, 509000, 531000, 558000] },
          { name: 'Delivered', data: [303500, 322200, 337600, 356400, 380500, 405200, 431100, 445300, 465100, 489600, 511200, 539300] }
        ]
      },
      status: { labels: ['Delivered', 'Reported', 'Queued', 'Failed', 'Rejected'], series: [86.7, 7.9, 2.1, 2.4, 0.9] },
      carriers: { categories: ['MCI Gateway', 'MTN Gateway', 'International Gateway', 'Backup SMPP', 'HTTP Gateway'], series: [{ name: 'SMS Volume', data: [1480000, 1215000, 812000, 356000, 224000] }] },
      revenue: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], series: [{ name: 'Client Revenue', data: [9300, 9800, 10120, 10800, 11780, 12640, 13410, 13980, 14650, 15380, 16150, 16930] }, { name: 'Vendor Cost', data: [6100, 6420, 6700, 7110, 7620, 8180, 8640, 9020, 9490, 9910, 10420, 10980] }] },
      topAccounts: [],
      routeHealth: [],
      channelStatus: [],
      alerts: []
    };
  }
}
