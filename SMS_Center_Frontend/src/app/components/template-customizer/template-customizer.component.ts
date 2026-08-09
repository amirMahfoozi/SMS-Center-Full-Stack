import { Component, OnInit } from '@angular/core';
import {  ModalDismissReasons, NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: '.app-template-customizer.invert-bg-white',
  templateUrl: './template-customizer.component.html',
  styleUrls: ['./template-customizer.component.css']
})
export class TemplateCustomizerComponent implements OnInit {
  constructor(private offcanvasService: NgbOffcanvas
    , private modalService: NgbModal) {

  }

  public closeResult!:string;
  public popTitle:string='test';

  ngOnInit(): void {
    
  }

  public getDismissReason(reason: any): string {
    try {
      if (reason === ModalDismissReasons.ESC) {
        return 'by pressing ESC';
      } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
        return 'by clicking on a backdrop';
      } else {
        return `with: ${reason}`;
      }
    } catch (error) {
      return `with: ${reason}`;
    }
  }
  
  public openModal(content: any) {
    try {
      this.offcanvasService.open(content, { position: 'end' }).result.then(
        (result) => {
          this.closeResult = `Closed with: ${result}`;
        },
        (reason) => {
          this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        },
      );
    } catch (error) {
    }
  }
}
