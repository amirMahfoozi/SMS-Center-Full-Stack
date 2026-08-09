import { Component } from '@angular/core';
import { PCardAlertModel } from '../../models/pcard-alert-model';
import { PCardControlBoxModel } from '../../models/pcard-control-box-model';
import { PCardHeaderModel } from '../../models/pcard-header-model';
import { PCardTableModel } from '../../models/pcard-table-model';
import administration from "src/assets/json/data/Role.json"
import { Router } from '@angular/router';
import { PPageBreadCrumnbModel } from '../../models/ppage-bread-crumb-model';
import { LoggerService } from 'src/app/services/logger.service';
import AllMenu from "src/assets/json/Menu/AllMenu.json"
import { PCardTableSortabelButtonModel } from '../../models/pcard-table-sortable-button-model';

@Component({
  selector: 'app-pcard',
  templateUrl: './pcard.component.html',
  styleUrls: ['./pcard.component.css']
})

export class PCardComponent {

  constructor(
    private router: Router,
    private logger: LoggerService) {

    this.breadCrumb = new PPageBreadCrumnbModel();

    this.setBreadCrumb();
  }

  public messageModel: PCardAlertModel = new PCardAlertModel();

  public controlBox: PCardHeaderModel = new PCardHeaderModel();

  public tableData: PCardTableModel = new PCardTableModel(administration, true, true, new PCardTableSortabelButtonModel());

  public breadCrumb: PPageBreadCrumnbModel;

  public setBreadCrumb() {
    try {
      var menuList: any[] = AllMenu;

      var foundedThisPage = menuList
        .find(current => current.urlfield == this.router.url);

      if (foundedThisPage == null) {
        this.breadCrumb = new PPageBreadCrumnbModel();
        return;
      }

      this.controlBox.cardTitle=foundedThisPage.viewName;
      this.breadCrumb = new PPageBreadCrumnbModel([], foundedThisPage.viewName);

      var parents: string[] = [];
      do {
        foundedThisPage = menuList
          .find(current => current.id == foundedThisPage.parentId);

        if (foundedThisPage != null) {
          parents.push(foundedThisPage.viewName);
        }

      } while (foundedThisPage != null);

      for (let index = parents.length - 1; index >= 0; index--) {
        const element = parents[index];

        this.breadCrumb.rootItems.push(element);
      }

    } catch (error) {
      this.logger.addException(error, true);
    }
  }

}
