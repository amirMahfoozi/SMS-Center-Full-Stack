import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { TourService } from 'src/app/services/tour.service';

@Component({
  selector: '.app-carrier.container-xxl.flex-grow-1.p-0',
  templateUrl: './carrier.component.html',
  styleUrls: ['./carrier.component.css']
})
export class CarrierComponent {
  public constructor(
    private tourService: TourService
  ) {

    this.pageConfig = new PageConfig();
    this.pageConfig.url = 'Carrier';
    tourService.setTour(`carrier`);

  }

  public pageConfig: PageConfig;
}
