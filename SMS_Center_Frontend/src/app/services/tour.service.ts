import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NavigationEnd, Router } from '@angular/router';
import { LoggerService } from './logger.service';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class TourService {

  constructor(
    private logger: LoggerService,
    private http: HttpClient,
    private router: Router,
    private translate: TranslateService
  ) {
    this.positionStyle = ``;
    this.popoverPositionStyle = ``;
    this.tourItems = [];
    this.tourList = [];
    this.thisTourIndex = 0;
    this.hasStartedTour = false;
    this.activeTourKey = 'system';
    this.currentDirection = this.translate.currentLang === 'fa' ? 'rtl' : 'ltr';

    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      if (this.isShow) {
        setTimeout(() => this.positionCurrentStep(), 450);
      }
    });

    this.translate.onLangChange.subscribe(event => {
      this.currentDirection = event.lang === 'fa' ? 'rtl' : 'ltr';
      if (this.isShow) {
        setTimeout(() => this.positionCurrentStep(), 100);
      }
    });
  }

  public tourList: any[];
  public tourItems: any[];
  public thisTourIndex: number;
  public isShow: boolean = false;
  public positionStyle: string;
  public popoverPositionStyle: string;
  public hasStartedTour: boolean;
  public activeTourKey: string;
  public currentDirection: 'rtl' | 'ltr';
  public targetFound: boolean = false;
  public currentTargetLabel: string = '';
  public stepWarning: string = '';

  public setTour(routing: string): void {
    this.loadTours(() => {
      const pageTour = this.findTour(routing);
      if (pageTour && pageTour.items && pageTour.items.length > 0) {
        this.tourItems = pageTour.items;
        this.activeTourKey = routing;
      }
    });
  }

  public startTour(tourKey: string = 'system'): void {
    this.loadTours(() => {
      const selectedTour = this.findTour(tourKey) || this.findTour('system') || this.tourList[0];
      if (!selectedTour || !selectedTour.items || selectedTour.items.length <= 0) {
        this.logger.addWarning('Tour content is not available.', false);
        return;
      }

      this.activeTourKey = selectedTour.routing || tourKey;
      this.tourItems = selectedTour.items;
      this.thisTourIndex = 0;
      this.isShow = true;
      this.hasStartedTour = true;
      this.stepWarning = '';
      document.body.classList.add('tour-active');
      this.next();
    });
  }

  public next(): void {
    if (this.tourItems.length <= 0) {
      this.logger.addWarning('Tour content is not available.', false);
      return;
    }

    if (this.tourItems.length <= this.thisTourIndex) {
      this.endTour();
      return;
    }

    const thisTourItem = this.tourItems[this.thisTourIndex];

    if (thisTourItem.waitForSelector && !this.selectItem(thisTourItem.waitForSelector)) {
      this.stepWarning = this.getLocalizedValue(thisTourItem, 'waitMessage') ||
        (this.currentDirection === 'rtl'
          ? 'ابتدا اقدام مشخص‌شده را انجام دهید، سپس ادامه دهید.'
          : 'Complete the highlighted action first, then continue.');
      this.positionCurrentStep();
      return;
    }

    this.stepWarning = '';

    if (thisTourItem.routing != null && thisTourItem.routing !== '') {
      const currentUrl = this.router.url.split('?')[0].replace(/^\//, '');
      const targetUrl = String(thisTourItem.routing).replace(/^\//, '');
      if (currentUrl.toLowerCase() !== targetUrl.toLowerCase()) {
        this.router.navigate([`/${targetUrl}`]).then(() => {
          setTimeout(() => this.positionCurrentStep(), Number(thisTourItem.delay || 650));
        });
        return;
      }
    }

    setTimeout(() => this.positionCurrentStep(), Number(thisTourItem.delay || 250));
  }

  public previous(): void {
    if (this.thisTourIndex <= 0) {
      return;
    }
    this.thisTourIndex--;
    this.stepWarning = '';
    this.next();
  }

  public goToAction(): void {
    const item = this.currentItem();
    if (item && item.actionRoute) {
      this.router.navigate([item.actionRoute]);
      setTimeout(() => this.positionCurrentStep(), 550);
    }
  }

  public currentItem(): any {
    if (!this.tourItems || this.tourItems.length <= this.thisTourIndex) {
      return null;
    }
    return this.tourItems[this.thisTourIndex];
  }

  public progressPercent(): number {
    if (!this.tourItems || this.tourItems.length === 0) {
      return 0;
    }
    return Math.round(((this.thisTourIndex + 1) / this.tourItems.length) * 100);
  }

  public endTour(): void {
    this.isShow = false;
    this.hasStartedTour = false;
    this.positionStyle = ``;
    this.popoverPositionStyle = ``;
    this.targetFound = false;
    this.stepWarning = '';
    document.body.classList.remove('tour-active');
  }

  public positionCurrentStep(): void {
    const item = this.currentItem();
    if (!item) {
      return;
    }

    const target = this.selectItem(item.selector);
    this.currentTargetLabel = item.selector || '';

    if (!target) {
      this.targetFound = false;
      this.positionStyle = `opacity:0;top:0;left:0;width:0;height:0;`;
      this.popoverPositionStyle = this.getFallbackPanelPosition();
      return;
    }

    this.targetFound = true;
    target.scrollIntoView({ behavior: 'smooth', block: item.scrollBlock || 'center', inline: 'center' });

    setTimeout(() => {
      const element = target.getBoundingClientRect();
      const padding = Number(item.padding || 10);
      const top = Math.max(8, element.top - padding);
      const left = Math.max(8, element.left - padding);
      const width = Math.min(window.innerWidth - left - 8, element.width + padding * 2);
      const height = Math.min(window.innerHeight - top - 8, element.height + padding * 2);

      this.positionStyle = `opacity:1;top:${top}px;left:${left}px;height:${height}px;width:${width}px;`;
      this.popoverPositionStyle = this.getPanelPosition({ top, left, width, height }, item);
    }, 260);
  }

  private loadTours(callback: () => void): void {
    if (this.tourList && this.tourList.length > 0) {
      callback();
      return;
    }

    this.http.get<any[]>(`./assets/tour-json/tour.json`).subscribe(
      tourItemsList => {
        this.tourList = tourItemsList || [];
        callback();
      },
      () => {
        this.logger.addWarning('Tour file could not be loaded.', false);
      }
    );
  }

  private findTour(routing: string): any {
    if (!this.tourList) {
      return null;
    }
    return this.tourList.find(current => String(current.routing).toLowerCase() === String(routing).toLowerCase());
  }

  private selectItem(elementSelector: string): HTMLElement | null {
    try {
      if (!elementSelector || elementSelector === 'body') {
        return document.querySelector('.layout-page') as HTMLElement || document.body;
      }

      const candidates = Array.from(document.querySelectorAll(elementSelector)) as HTMLElement[];
      const visible = candidates.find(element => this.isVisible(element));
      return visible || null;
    } catch (error) {
      return null;
    }
  }

  private isVisible(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    const style = window.getComputedStyle(element);
    return !!rect && rect.width > 2 && rect.height > 2 && style.visibility !== 'hidden' && style.display !== 'none' && style.opacity !== '0';
  }

  private getPanelPosition(target: { top: number, left: number, width: number, height: number }, item: any): string {
    const margin = 16;
    const gap = 18;
    const panelWidth = Math.min(Number(item.cardWidth || 430), window.innerWidth - margin * 2);
    const card = document.querySelector('.tour-card') as HTMLElement;
    const measuredHeight = card ? Math.min(card.getBoundingClientRect().height || 480, window.innerHeight - margin * 2) : 480;
    const panelHeight = Math.min(Number(item.cardHeight || measuredHeight || 480), window.innerHeight - margin * 2);

    const spaces = {
      right: window.innerWidth - (target.left + target.width) - gap - margin,
      left: target.left - gap - margin,
      bottom: window.innerHeight - (target.top + target.height) - gap - margin,
      top: target.top - gap - margin
    };

    const placements = String(item.placement || '').split(',').map(x => x.trim()).filter(x => !!x);
    const orderedPlacements = placements.length > 0 ? placements : this.rankPlacements(spaces);

    for (const placement of orderedPlacements) {
      const position = this.tryPlacement(placement, target, panelWidth, panelHeight, gap, margin);
      if (position) {
        return position;
      }
    }

    return this.getLeastOverlappingPosition(target, panelWidth, panelHeight, gap, margin);
  }

  private rankPlacements(spaces: { right: number, left: number, bottom: number, top: number }): string[] {
    return Object.entries(spaces)
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0]);
  }

  private tryPlacement(
    placement: string,
    target: { top: number, left: number, width: number, height: number },
    panelWidth: number,
    panelHeight: number,
    gap: number,
    margin: number
  ): string | null {
    let left = margin;
    let top = margin;

    if (placement === 'right') {
      left = target.left + target.width + gap;
      top = this.clamp(target.top, margin, window.innerHeight - panelHeight - margin);
      if (left + panelWidth <= window.innerWidth - margin) {
        return this.styleForPanel(top, left, panelWidth, panelHeight);
      }
    }

    if (placement === 'left') {
      left = target.left - panelWidth - gap;
      top = this.clamp(target.top, margin, window.innerHeight - panelHeight - margin);
      if (left >= margin) {
        return this.styleForPanel(top, left, panelWidth, panelHeight);
      }
    }

    if (placement === 'bottom') {
      left = this.clamp(target.left + (target.width - panelWidth) / 2, margin, window.innerWidth - panelWidth - margin);
      top = target.top + target.height + gap;
      if (top + panelHeight <= window.innerHeight - margin) {
        return this.styleForPanel(top, left, panelWidth, panelHeight);
      }
    }

    if (placement === 'top') {
      left = this.clamp(target.left + (target.width - panelWidth) / 2, margin, window.innerWidth - panelWidth - margin);
      top = target.top - panelHeight - gap;
      if (top >= margin) {
        return this.styleForPanel(top, left, panelWidth, panelHeight);
      }
    }

    return null;
  }

  private getLeastOverlappingPosition(
    target: { top: number, left: number, width: number, height: number },
    panelWidth: number,
    panelHeight: number,
    gap: number,
    margin: number
  ): string {
    const bottomTop = this.clamp(target.top + target.height + gap, margin, window.innerHeight - panelHeight - margin);
    const topTop = this.clamp(target.top - panelHeight - gap, margin, window.innerHeight - panelHeight - margin);
    const rightLeft = this.clamp(target.left + target.width + gap, margin, window.innerWidth - panelWidth - margin);
    const leftLeft = this.clamp(target.left - panelWidth - gap, margin, window.innerWidth - panelWidth - margin);

    const candidates = [
      { top: bottomTop, left: this.clamp(target.left, margin, window.innerWidth - panelWidth - margin) },
      { top: topTop, left: this.clamp(target.left, margin, window.innerWidth - panelWidth - margin) },
      { top: this.clamp(target.top, margin, window.innerHeight - panelHeight - margin), left: rightLeft },
      { top: this.clamp(target.top, margin, window.innerHeight - panelHeight - margin), left: leftLeft },
      { top: margin, left: window.innerWidth - panelWidth - margin }
    ];

    const targetRect = { top: target.top, left: target.left, right: target.left + target.width, bottom: target.top + target.height };
    const best = candidates.sort((a, b) => this.overlapArea(a, panelWidth, panelHeight, targetRect) - this.overlapArea(b, panelWidth, panelHeight, targetRect))[0];
    return this.styleForPanel(best.top, best.left, panelWidth, panelHeight);
  }

  private overlapArea(panel: { top: number, left: number }, width: number, height: number, target: { top: number, left: number, right: number, bottom: number }): number {
    const right = panel.left + width;
    const bottom = panel.top + height;
    const xOverlap = Math.max(0, Math.min(right, target.right) - Math.max(panel.left, target.left));
    const yOverlap = Math.max(0, Math.min(bottom, target.bottom) - Math.max(panel.top, target.top));
    return xOverlap * yOverlap;
  }

  private styleForPanel(top: number, left: number, width: number, height: number): string {
    return `top:${Math.round(top)}px;left:${Math.round(left)}px;width:${Math.round(width)}px;max-height:${Math.round(height)}px;`;
  }

  private clamp(value: number, min: number, max: number): number {
    if (max < min) {
      return min;
    }
    return Math.max(min, Math.min(max, value));
  }

  private getFallbackPanelPosition(): string {
    const panelWidth = Math.min(470, window.innerWidth - 32);
    const left = Math.max(16, (window.innerWidth - panelWidth) / 2);
    return `top:110px;left:${Math.round(left)}px;width:${Math.round(panelWidth)}px;max-height:${window.innerHeight - 140}px;`;
  }

  private getLocalizedValue(item: any, field: string): string {
    if (!item) {
      return '';
    }
    const suffix = this.currentDirection === 'rtl' ? 'Fa' : 'En';
    return item[`${field}${suffix}`] || '';
  }
}
