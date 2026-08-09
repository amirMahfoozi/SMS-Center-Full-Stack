import { Component, OnInit } from '@angular/core';
import * as jsonData from '../../../../../package-lock.json';

@Component({
  selector: 'app-version-tag',
  templateUrl: './version-tag.component.html',
  styleUrls: ['./version-tag.component.css']
})
export class VersionTagComponent implements OnInit{
  public data: any = jsonData;
  public versionName!:string;
  public date!:number;
  ngOnInit() {
    this.versionName = this.data.version;
    this.date =  new Date().getFullYear();
  }
}
