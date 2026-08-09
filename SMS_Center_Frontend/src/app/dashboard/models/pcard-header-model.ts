import { PCardControlBoxModel } from "./pcard-control-box-model";

export class PCardHeaderModel {

    public constructor(controlBox?: PCardControlBoxModel,
        cardTitle?: string) {

        if (controlBox == null) {
            this.controlBox = new PCardControlBoxModel(true, true, true, true, true);
        } else {
            this.controlBox = controlBox;
        }

        if (cardTitle == null) {
            this.cardTitle = ``;
        } else {
            this.cardTitle = cardTitle;
        }
    }

    public controlBox: PCardControlBoxModel;

    public cardTitle: string;

}