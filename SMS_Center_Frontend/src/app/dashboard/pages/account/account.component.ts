import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { TourService } from 'src/app/services/tour.service';

@Component({
  selector: '.app-account.container-xxl.flex-grow-1.p-0',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})

export class AccountComponent {
  public constructor(
    private tourService: TourService
  ) {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Accountent';
    tourService.setTour(`account`);
  }

  public pageConfig: PageConfig;
}