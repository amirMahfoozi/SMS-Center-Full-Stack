import { Component, Input } from '@angular/core';
import { PCardAlertModel } from '../../models/pcard-alert-model';

@Component({
  selector: 'app-pcard-alert',
  templateUrl: './pcard-alert.component.html',
  styleUrls: ['./pcard-alert.component.css']
})

export class PCardAlertComponent {

  @Input() messageModel!: PCardAlertModel;
  
}
