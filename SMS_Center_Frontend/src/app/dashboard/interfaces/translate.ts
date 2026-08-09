import { DropDownValue } from "../models/entity-defin";

export interface Translate {
    language: string;
    key?: string;
    value?: string;
    label: string;
}

export interface TranslateItem {
    key?: string;
    value?: string;
    active?: boolean;
}