import { Component, HostListener, OnInit } from '@angular/core';
import { LoggerService } from 'src/app/services/logger.service';
import { TourService } from 'src/app/services/tour.service';

@Component({
  selector: 'app-tour',
  templateUrl: './tour.component.html',
  styleUrls: ['./tour.component.css']
})
export class TourComponent implements OnInit {

  constructor(
    public logger: LoggerService,
    public tourService: TourService
  ) { }

  public ngOnInit(): void { }

  @HostListener('window:resize')
  public onResize(): void {
    if (this.tourService.isShow) {
      this.tourService.positionCurrentStep();
    }
  }

  @HostListener('document:keydown.escape')
  public onEscape(): void {
    if (this.tourService.isShow) {
      this.skip();
    }
  }

  public skip(): void {
    this.tourService.endTour();
  }

  public next(): void {
    if (this.tourService.tourItems.length <= this.tourService.thisTourIndex + 1) {
      this.tourService.endTour();
      return;
    }

    this.tourService.thisTourIndex++;
    this.tourService.next();
  }

  public previous(): void {
    this.tourService.previous();
  }

  public get item(): any {
    return this.tourService.currentItem();
  }
}
