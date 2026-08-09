import { Component, Input } from '@angular/core';
import { PPageBreadCrumnbModel } from '../../models/ppage-bread-crumb-model';

@Component({
  selector: 'app-ppage-bread-crumb',
  templateUrl: './ppage-bread-crumb.component.html',
  styleUrls: ['./ppage-bread-crumb.component.css']
})
export class PPageBreadCrumbComponent {

  @Input() breadCrumnModel!: PPageBreadCrumnbModel;
}
