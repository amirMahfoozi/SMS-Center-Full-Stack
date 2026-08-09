import {Component,Input,Output,EventEmitter} from '@angular/core';


@Component({
  selector: 'app-multi-select-dropdown',
  templateUrl: './multi-select-dropdown.component.html',
  styleUrls: ['./multi-select-dropdown.component.css']
})
export class MultiSelectDropdownComponent {
  showDropDown:boolean;
  @Input() list!:any[]; 
  @Input() bindingValue!:any[]; 
    
 @Output() shareCheckedList = new EventEmitter();    
    
    public checkedList : any[];
    friendlyNames : any[];
    boolsList: boolean[];

  constructor() {
    this.checkedList = [];
    this.friendlyNames = [];
    this.showDropDown = false;
    this.boolsList = [];
   }

       getSelectedValue(status:Boolean,value:String,friendlyName:string){
        if(status){
          this.checkedList.push(value);
          this.friendlyNames.push(friendlyName);  
        }else{
            var index = this.checkedList.indexOf(value);
            var index2 = this.friendlyNames.indexOf(friendlyName);
            this.checkedList.splice(index,1);
            this.friendlyNames.splice(index2,1);  
        }
        
        //share checked list
        this.shareCheckedlist();
    }
    shareCheckedlist(){
         this.shareCheckedList.emit(this.checkedList);
    }



}