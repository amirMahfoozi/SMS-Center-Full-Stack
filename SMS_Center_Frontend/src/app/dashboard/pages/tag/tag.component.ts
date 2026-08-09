import { Component } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { TourService } from 'src/app/services/tour.service';

@Component({
  selector: '.app-tag.container-xxl.flex-grow-1.p-0',
  templateUrl: './tag.component.html',
  styleUrls: ['./tag.component.css']
})

export class TagComponent {
  public constructor(
    private tourService:TourService
  ) {

    this.pageConfig = new PageConfig();
    this.pageConfig.url='Tagent';

    tourService.setTour(`tag`);
  }

  public pageConfig: PageConfig;
}
