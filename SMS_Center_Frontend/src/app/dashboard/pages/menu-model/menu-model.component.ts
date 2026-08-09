import { Component, OnInit } from '@angular/core';
import { PageConfig } from '../../models/editable-global';
import { ApiSearchRequestTable } from '../../models/api-search-request-table';
import { UserApiService } from '../../services/user-api.service';
import { ApiRequestModel } from 'src/app/models/api-request-model';
import { LoggerService } from 'src/app/services/logger.service';
import { TreeViewInputModel, TreeViewModel } from '../../models/tree-view-model';

@Component({
  selector: '.app-menu-model.container-xxl.flex-grow-1.p-0',
  templateUrl: './menu-model.component.html',
  styleUrls: ['./menu-model.component.css']
})

export class MenuModelComponent implements OnInit {
  public constructor(
    private apiService: UserApiService,
    private logger: LoggerService
  ) {

    this.loading = true;
    this.apiResponse = [];
  }

  public loading: boolean;
  public apiDataModel!: TreeViewInputModel;
  public apiResponse: any[];

  public ngOnInit() {
    try {
      this.loading = true;

      let url = `MenuModel?orderBy=&direction=&page=&size=1000&paginate=false&search=`;

      if (!this.apiService.tokenValidation(new ApiRequestModel(url))) {
        return;
      }

      this.apiService.getWitoutPage(new ApiRequestModel(url))
        .subscribe(
          result => {
            this.logger.addResponseLog(url, result, `Get All`);
            this.apiResponse = result;
            this.loading=false;
            this.mapData();
          },
          error => {
            this.logger.addError(error, true);
            this.loading=false;
          },
          () => {
          }
        );
    } catch (e) {
      this.logger.addException(e, true);
    }
  }

  public mapData() {
    try {
      if (this.apiDataModel == null) {
        this.apiDataModel = new TreeViewInputModel([], true, true, true, true);
      }

      var items = this.apiResponse
        .filter(current => current.parentId == null)
        .sort(((a, b) => a.name - b.name));

      for (let index = 0; index < items.length; index++) {
        const element = items[index];
        var itemModels = new TreeViewModel(element.viewName, element.name, element.id, true, false);

        var childs = this.apiResponse
          .filter(current => current.parentId == element.id)
          .sort(((a, b) => a.name - b.name));

        for (let secondIndex = 0; secondIndex < childs.length; secondIndex++) {

          if (!itemModels.childrens) {
            itemModels.childrens = [];
          }

          const secondElement = childs[secondIndex];
          var childModels = new TreeViewModel(secondElement.viewName, secondElement.name, secondElement.id, true, false);


          var grandChilds = this.apiResponse
            .filter(current => current.parentId == secondElement.id)
            .sort(((a, b) => a.name - b.name));

          for (let thirdIndex = 0; thirdIndex < grandChilds.length; thirdIndex++) {

            if (!childModels.childrens) {
              childModels.childrens = [];
            }

            const thirdElement = grandChilds[thirdIndex];

            childModels.childrens.push(new TreeViewModel(thirdElement.viewName, thirdElement.name, thirdElement.id, true, false));

          }

          itemModels.childrens.push(childModels);
        }

        this.apiDataModel.inputData.push(itemModels);
      }

    } catch (error) {
      this.logger.addException(error, false);
    }
  }
}
