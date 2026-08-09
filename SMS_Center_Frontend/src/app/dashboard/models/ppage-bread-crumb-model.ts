export class PPageBreadCrumnbModel {

    public constructor(rootItems?: string[],
        thisPage?: string) {

        if (rootItems == null) {
            this.rootItems = [];
        } else {
            this.rootItems = rootItems;
        }

        if (thisPage == null) {
            this.thisPage = '';
        } else {
            this.thisPage = thisPage;
        }
    }

    public rootItems: string[];

    public thisPage: string;
}