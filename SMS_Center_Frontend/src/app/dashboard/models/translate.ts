import * as Interfaces from '../interfaces/translate';

export class Translate implements Interfaces.Translate {
    public constructor(language: string, label: string, key?: string, value?: string) {
        this.language = language;
        this.value = value;
        this.label = label;
        this.key = key;
    }

    public language: string;
    public key?: string;
    public value?: string;
    public label: string;
}


export class TranslateItem implements Interfaces.TranslateItem {
    public constructor(key?: string, value?: string, active?: boolean) {
        this.key = key;
        this.value = value;
        this.active = active;
    }

    public key?: string;
    public value?: string;
    public active?: boolean;
}
