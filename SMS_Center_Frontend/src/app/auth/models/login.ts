import * as Interfaces from '../interfaces/login';

export class Login implements Interfaces.Login {

    public constructor() {

        this.email = '';
        this.password = '';

    }

    public email: string;
    public password: string;

}