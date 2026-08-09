import { Guid } from 'guid-typescript';
import * as Interfaces from '../interfaces/alert';

export class Alert implements Interfaces.Alert {
    public constructor(message:string) {

        this.id = Guid.create().toString();
        this.message = message;
    }

    public id: string;
    public message: string;
}
