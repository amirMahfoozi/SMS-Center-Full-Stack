// **************************************************
import { Injectable } from '@angular/core';
import { Dropdown } from '../models/dropdown';
import * as Enums from '../../assets/Enums.json';
import { UserApiService } from '../dashboard/services/user-api.service';
import { ApiRequestModel } from '../models/api-request-model';
import { LoggerService } from './logger.service';
// **************************************************

@Injectable({
  providedIn: 'root',
})

export class TreeviewService {

  public constructor(
    private logger: LoggerService
    ) {

  }

  public enumsList: any[] = Enums;
  
}
