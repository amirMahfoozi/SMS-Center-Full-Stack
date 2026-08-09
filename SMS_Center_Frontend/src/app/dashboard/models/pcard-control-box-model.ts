export class PCardControlBoxModel {

    public constructor(helpButton?: boolean,
        createButton?: boolean,
        printButton?:boolean,
        editColumnButton?:boolean,
        refreshButton?:boolean
        ) {

        if (helpButton == null) {
            this.helpButton = false;
        } else {
            this.helpButton = helpButton;
        }

        if (createButton == null) {
            this.createButton = false;
        } else {
            this.createButton = createButton;
        }

        if (printButton== null) {
            this.printButton = false;
        } else {
            this.printButton = printButton;
        }

        if (editColumnButton== null) {
            this.editColumnButton = false;
        } else {
            this.editColumnButton = editColumnButton;
        }

        if (refreshButton== null) {
            this.refreshButton = false;
        } else {
            this.refreshButton = refreshButton;
        }

    }

    public helpButton: boolean;

    public createButton: boolean;

    public printButton:boolean;

    public editColumnButton:boolean;

    public refreshButton:boolean;
    
}