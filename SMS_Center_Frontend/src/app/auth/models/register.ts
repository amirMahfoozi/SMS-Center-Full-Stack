import * as Interfaces from '../interfaces/register';

export class Register implements Interfaces.Register {

    public constructor() {

        this.FirstName = '';
        this.FirstNameValidation = [];
        this.LastName = '';
        this.LastNameValidation = [];
        this.EmailAddress = '';
        this.EmailAddressValidation = [];
        this.Password = '';
        this.PasswordValidation = [];
        this.ConfirmPrivacy = false;
        this.ConfirmPrivacyValidation = [];
    }

    public FirstName: string;
    public FirstNameValidation: string[];
    public LastName: string;
    public LastNameValidation: string[];
    public EmailAddress: string;
    public EmailAddressValidation: string[];
    public Password: string;
    public PasswordValidation: string[];
    public ConfirmPrivacy: boolean;
    public ConfirmPrivacyValidation: string[];

}