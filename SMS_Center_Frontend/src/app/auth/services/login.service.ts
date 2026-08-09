import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import * as Interfaces from '../interfaces/login';
import * as Setting from '../../../assets/settings.json';
import { LoginResponse } from '../interfaces/login-response';
import { LoggerService } from 'src/app/services/logger.service';


const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' },)
};

@Injectable({
    providedIn: 'root',
})

export class LoginService {

    public constructor(
        private http: HttpClient
        , public logger: LoggerService
    ) {
    }

    public data: any = Setting;

    public tokenType = 'Bearer ';

    public tokenResponse?: LoginResponse;

    public getToken(login: Interfaces.Login): Observable<LoginResponse> {

        let data = { username: login.email, password: login.password };
        let url = `${this.data.mainUrl}/authenticate`;

        return this.http.post<LoginResponse>(url, data, httpOptions).pipe();
    }

}