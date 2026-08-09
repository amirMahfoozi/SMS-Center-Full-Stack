import { Component, Input } from '@angular/core';
import { PCardHeaderModel } from '../../models/pcard-header-model';

@Component({
  selector: 'app-pcard-header',
  templateUrl: './pcard-header.component.html',
  styleUrls: ['./pcard-header.component.css']
})

export class PCardHeaderComponent {

  @Input() headerOption!: PCardHeaderModel;

}
