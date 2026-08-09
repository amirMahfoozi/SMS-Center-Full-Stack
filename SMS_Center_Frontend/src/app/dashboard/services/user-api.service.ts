// **************************************************
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as Setting from '../../../assets/settings.json';
import { ApiResponseTable } from "../models/api-response-table";
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { EntityDefin } from '../interfaces/entity-defin';
import { Router } from '@angular/router';
import { LoggerService } from 'src/app/services/logger.service';
// **************************************************


@Injectable({
  providedIn: 'root',
})

export class UserApiService {

  public constructor(
    private http: HttpClient
    , public logger: LoggerService
    , private router:Router) {

  }

  public data: any = Setting;

  public getAll(apiRequest: ApiRequestModel): Observable<ApiResponseTable> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;
    
    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`getAll`);

    return this.http.get<ApiResponseTable>(finalUrl, { headers }).pipe();
  }

  public getJson(apiRequest: ApiRequestModel): Observable<any> {

    let finalUrl = `${apiRequest.url}`;
    
    return this.http.get(finalUrl).pipe();
  }

  public getWhitoutToken(apiRequest: ApiRequestModel): Observable<ApiResponseTable> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`getWhitoutToken`);

    return this.http.get<ApiResponseTable>(finalUrl).pipe();
  }

  public postWhitoutToken(apiRequest: ApiRequestModel): Observable<ApiResponseTable> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`postWhitoutToken`);

    return this.http.post<ApiResponseTable>(finalUrl, apiRequest.body).pipe();
  }

  public getWitoutPage(apiRequest: ApiRequestModel): Observable<any[]> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`getWitoutPage`);

    return this.http.get<any[]>(finalUrl, { headers }).pipe();
  }

  public getSingleItem(apiRequest: ApiRequestModel): Observable<any> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`getSingleItem`);

    return this.http.get<any>(finalUrl, { headers }).pipe();
  }

  public deleteItem(apiRequest: ApiRequestModel): Observable<any> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`deleteItem`);

    return this.http.delete<string>(finalUrl, { headers });
  }

  public postItem(apiRequest: ApiRequestModel): Observable<any> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`postItem`);

    return this.http.post<string>(finalUrl, apiRequest.body, { headers });
  }

  public patchItem(apiRequest: ApiRequestModel): Observable<any> {

    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`patchItem`);

    return this.http.patch<string>(finalUrl, apiRequest.body, { headers });
  }

  public getEntity(apiRequest: ApiRequestModel): Observable<any[]> {

    let finalUrl = `${this.data.mainUrl}/Entitydefin?orderBy=&direction=&page=0&size=1000&paginate=false&search=endpoint:${apiRequest.url}`;

    this.tokenValidation(apiRequest);

    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`getEntity`);

    return this.http.get<EntityDefin[]>(finalUrl, { headers }).pipe();
  }

  public generateUrl(urlRequest: string): string {

    return `${this.data.mainUrl}/Entitydefin?orderBy=&direction=&page=0&size=1000&paginate=false&search=endpoint:${urlRequest}`;

  }

  public generateUrlAll(): string {

    return `${this.data.mainUrl}/Entitydefin?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

  }

  public tokenValidation(apiRequest: ApiRequestModel): boolean
  {
    if(apiRequest.url.indexOf("Userent") < 0){
      if(apiRequest.token == null || apiRequest.token == "" || apiRequest.token == "UNAUTHORIZED")
      {
        this.router.navigate(["login"]);
        return false;
      }
    }
      return true;
  }

  public uploadFile(apiRequest: ApiRequestModel,file:File){
    let finalUrl = `${this.data.mainUrl}/${apiRequest.url}`;
    
    this.tokenValidation(apiRequest);
    
    const headers = { 'Authorization': `Bearer ${apiRequest.token}` };

    const formData=new FormData();

    formData.append('file',file);

    this.logger.addRequestLog(headers, apiRequest, finalUrl,`Upload File`);

    return this.http.post<any>(finalUrl,formData, { headers }).pipe();
  }
  
  public generateFileUrl(fileName:string){
    return `${this.data.mainUrl}/File/downloadFile/${fileName}`;
  }
}