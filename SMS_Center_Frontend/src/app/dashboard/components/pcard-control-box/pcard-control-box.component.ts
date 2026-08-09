import { Component, Input } from '@angular/core';
import { PCardControlBoxModel } from '../../models/pcard-control-box-model';

@Component({
  selector: 'app-pcard-control-box',
  templateUrl: './pcard-control-box.component.html',
  styleUrls: ['./pcard-control-box.component.css']
})

export class PCardControlBoxComponent {

  @Input() headerOption!: PCardControlBoxModel;

  
}
