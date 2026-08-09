import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.css']
})

export class ConfirmModalComponent {
  @Output() childEvent = new EventEmitter();
  
  @Input() PageMessage!: String;
  @Input() PageTitle!: String;
  
  cancel() {
    this.childEvent.emit(false);
  }

  ok() {
    this.childEvent.emit(true);
  }
}
