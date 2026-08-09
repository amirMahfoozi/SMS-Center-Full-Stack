import * as Interfaces from '../interfaces/menu';

export class Menu implements Interfaces.Menu {
    public constructor(
        apiResponse: any
    ) {
        this.name = apiResponse.viewName;
        this.icon = apiResponse.icon;
        this.url = apiResponse.urlfield;
        this.color = apiResponse.color;
        this.id = apiResponse.id;
        this.order=apiResponse.name;
        this.children = [];
    }

    public id: string;
    public order:string;
    public name: string;
    public icon: string;
    public url: string;
    public children: any[];
    public parent: any;
    public color: string;
}
