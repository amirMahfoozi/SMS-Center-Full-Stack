import { Dropdown } from "src/app/interfaces/dropdown";

export class SendMessageModel {
    public constructor(
        inputIsSingle: boolean
        , inputProductList?: Dropdown[]
        , inputShortcodeList?: Dropdown[]
        , inputContactGroupList?: Dropdown[]
    ) {
        this.isSingle = inputIsSingle;

        if (inputProductList) {
            this.productList = inputProductList;
        } else {
            this.productList = [];
        }


        if (inputShortcodeList) {
            this.shortcodeList = inputShortcodeList;
        } else {
            this.shortcodeList = [];
        }


        if (inputContactGroupList) {
            this.contactGroupList = inputContactGroupList;
        } else {
            this.contactGroupList = [];
        }
    }

    public isSingle: boolean;
    public productList: Dropdown[];
    public shortcodeList: Dropdown[];
    public contactGroupList: Dropdown[];
}
