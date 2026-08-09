import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  constructor() { 
    this.url = 'http://localhost:20438/';
  }

  public url: string;

  public httpOptions: Object = {
    headers: new Headers({
      'Content-Type': 'application/json'
    })
  }
}
