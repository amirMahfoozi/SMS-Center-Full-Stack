import { Injectable } from '@angular/core';
import { LogLevel } from '../models/log-level ';
import { ApiRequestModel } from '../interfaces/api-request-model';

@Injectable({
    providedIn: 'root',
})
export class LoggerService {

    logLevel: LogLevel = new LogLevel();

    private infoMessages: any[] = [];
    private infoJsonMessages: any[] = [];
    private warningMessages: any[] = [];
    private warningJsonMessages: any[] = [];
    private errorMessages: any[] = [];
    private errorJsonMessages: any[] = [];

    private readonly maxVisibleMessages: number = 4;

    constructor() { }

    public addInfo(msg: any, isJson: boolean): void {
        if (isJson) {
            this.pushLimited(this.infoJsonMessages, msg);
        } else {
            this.pushLimited(this.infoMessages, msg);
        }
        this.logWith(this.logLevel.Info, msg);
    }

    public addLog(msg: string, level: any): void {
        this.logWith(level, msg);
    }

    public addWarning(msg: any, isJson: boolean): void {
        if (isJson) {
            this.pushLimited(this.warningJsonMessages, this.formatMessage(msg));
        } else {
            this.pushLimited(this.warningMessages, msg);
        }
        this.logWith(this.logLevel.Warn, msg);
    }

    public addError(msg: any, isJson: boolean): void {
        const formatted = this.formatMessage(msg);
        // Week 7 UX polish: show a short human message in the UI instead of a
        // huge HttpErrorResponse JSON block.  Full details still go to console.
        if (isJson) {
            this.pushLimited(this.errorMessages, formatted);
        } else {
            this.pushLimited(this.errorMessages, msg);
        }
        this.logWith(this.logLevel.Error, msg);
    }

    public addException(error: any, isJson: boolean): void {
        const formatted = this.formatMessage(error);
        this.pushLimited(this.errorMessages, formatted);
        this.logWith(this.logLevel.Error, error);
    }

    public addRequestLog(headers: any, apiRequest: ApiRequestModel, finalUrl: string, methodName: string) {
        var jsonHttpHeaders = JSON.stringify(headers);
        this.addLog(`send request with mehotdName: ${methodName}
        url:${finalUrl}
        headers:${jsonHttpHeaders}
        token:${apiRequest.token}
        body:${apiRequest.body}
        `, this.logLevel.req);
    }

    public addResponseLog(url: string, result: any, methodName: string) {
        var jsonResult = JSON.stringify(result);
        this.addLog(`get Response with mehotdName: ${methodName}
        url:${url}
        result:
        ${jsonResult}
        `, this.logLevel.res);
    }

    private pushLimited(target: any[], value: any): void {
        if (value == null || value === '') {
            return;
        }
        target.push(value);
        while (target.length > this.maxVisibleMessages) {
            target.shift();
        }
    }

    private formatMessage(msg: any): string {
        if (msg == null || msg === '') {
            return '';
        }
        if (typeof msg === 'string') {
            return msg;
        }

        const status = msg.status;
        const url = msg.url;
        const detail = msg.error?.detail || msg.error?.message || msg.message;

        if (status === 0) {
            return 'Backend is not reachable. Please make sure FastAPI is running on port 30036.';
        }
        if (status === 401 || status === 403) {
            return 'Your session is not authorized. Please login again.';
        }
        if (status === 404) {
            return `Requested backend resource was not found${url ? ': ' + url : ''}.`;
        }
        if (status >= 500) {
            return `Backend server error${detail ? ': ' + detail : ''}.`;
        }
        if (detail) {
            return detail;
        }

        try {
            return JSON.stringify(msg).replaceAll(`":`, `": `);
        } catch {
            return String(msg);
        }
    }

    private logWith(level: any, msg: any): void {
        if (msg == null || msg == '') {
            return;
        }
        if (msg instanceof String == false && typeof msg !== 'string') {
            try {
                msg = JSON.stringify(msg);
            } catch {
                msg = String(msg);
            }
        }

        switch (level) {
            case this.logLevel.None:
                return console.log(msg);
            case this.logLevel.Info:
                return console.info('%c' + msg, 'color: #6495ED');
            case this.logLevel.Warn:
                return console.warn('%c' + msg, 'color: #FF8C00');
            case this.logLevel.Error:
                return console.error('%c' + msg, 'color: #DC143C');
            case this.logLevel.req:
                return console.info('%c' + msg, 'color: #3973ac');
            case this.logLevel.res:
                return console.info('%c' + msg, 'color: #aa4bfd');

            default:
                console.debug(msg);
        }
    }

    public getInfo() { return this.infoMessages; }
    public getWarning() { return this.warningMessages; }
    public getError() { return this.errorMessages; }
    public getJsonInfo() { return this.infoJsonMessages; }
    public getJsonWarning() { return this.warningJsonMessages; }
    public getJsonError() { return this.errorJsonMessages; }
    public clearInfo() { this.infoMessages.length = 0; }
    public clearWarning() { this.warningMessages.length = 0; }
    public clearError() { this.errorMessages.length = 0; this.errorJsonMessages.length = 0; }
    public deleteItemInfo(index: number) { this.infoMessages.splice(index, 1); }
    public deleteItemWarning(index: number) { this.warningMessages.splice(index, 1); }
    public deleteItemError(index: number) { this.errorMessages.splice(index, 1); }
}
