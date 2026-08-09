import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import * as enJson from '../../../../assets/i18n/en.json';
import * as faJson from '../../../../assets/i18n/fa.json';
import * as frJson from '../../../../assets/i18n/fr.json';
import { Translate, TranslateItem } from '../../models/translate';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { LoggerService } from 'src/app/services/logger.service';


@Component({
  selector: '.app-translate-editor.container-xxl.flex-grow-1.p-0',
  templateUrl: './translate-editor.component.html',
  styleUrls: ['./translate-editor.component.css']
})
export class TranslateEditorComponent implements OnInit {
  
  constructor(
    public logger: LoggerService
    , private sanitizer: DomSanitizer
  ) {
    this.faLanguage = [];
    this.enLanguage = [];
    this.frLanguage = [];
    this.thisKeys = [];
    this.editItem = [];
  }

  

  public faLanguage: TranslateItem[];
  public exportFaLink!: SafeUrl;
  public enLanguage: TranslateItem[];
  public exportEnLink!: SafeUrl;
  public frLanguage: TranslateItem[];
  public exportFrLink!: SafeUrl;

  public thisKeys: TranslateItem[];
  public searchString!: string;
  public editItem: Translate[];
  public isnew: boolean = false;
  public loading: boolean = false;
  public actionCompeleted:boolean=false;


  public ngOnInit(): void {
    try {
      this.loading = true;
      this.enLanguage = Object.entries(enJson as TranslateItem).map(([key, value]) => {
        return {
          key: key,
          value: value,
          active: false,
        };
      });

      this.faLanguage = Object.entries(faJson as TranslateItem).map(([key, value]) => {
        return {
          key: key,
          value: value,
          active: false,
        };
      });

      this.frLanguage = Object.entries(frJson as TranslateItem).map(([key, value]) => {
        return {
          key: key,
          value: value,
          active: false,
        };
      });

      for (let index = 0; index < 100; index++) {
        this.thisKeys.push(this.enLanguage[index]);
      }
    } catch (error) {
      this.logger.addException(error,true);
    }
    this.loading = false;
  }

  public search() {
    try {
      if (this.searchString
        && this.searchString == null) {
        return;
      }

      const filterElement =
        this.enLanguage
          .filter(current =>
            current.key?.toLowerCase().includes(this.searchString.toLowerCase()));

      if (filterElement.length < 100) {
        this.thisKeys = filterElement;
        return;
      }

      for (let index = 0; index < 100; index++) {
        this.thisKeys.push(filterElement[index]);
      }
    } catch (error) {
      this.logger.addException(error,true);
    }
  }

  public edit(thisItem: TranslateItem) {
    try {
      this.loading = true;
      this.editItem = [];
      this.isnew = false;

      var element = this.enLanguage
        .find(x => x.key === thisItem.key);
      if (element == null)
        return;

      this.editItem.push(new Translate(`en`, `en-US`, element.key, element.value));

      element = this.faLanguage
        .find(x => x.key === thisItem.key);
      if (element == null)
        return;

      this.editItem.push(new Translate(`fa`, `fa-IR`, element.key, element.value));

      element = this.frLanguage
        .find(x => x.key === thisItem.key);
      if (element == null)
        return;

      this.editItem.push(new Translate(`fr`, `fr-FR`, element.key, element.value));
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    this.loading = false;
  }

  public addNew() {
    try {
      this.editItem = [];
      this.isnew = true;

      this.editItem.push(new Translate(`en`, `en-US`, ``, ``));
      this.editItem.push(new Translate(`fa`, `fa-IR`, ``, ``));
      this.editItem.push(new Translate(`fr`, `fr-FR`, ``, ``));
    } catch (error) {
      
      this.logger.addException(error,true);
    }
  }

  public save() {
    try {
      if (this.editItem[0].value==``||
        this.editItem[1].value==``||
        this.editItem[2].value==``||
        this.editItem[0].key==``) {
        alert(`تمام مقادیر اجباری است`);
        return;
      }
      this.loading = true;
      if (this.isnew) {
        this.enLanguage.push(new TranslateItem(
          this.editItem[0].key
          , this.editItem[0].value
          , true));

        this.faLanguage.push(new TranslateItem(
          this.editItem[0].key
          , this.editItem[1].value
          , true));

        this.frLanguage.push(new TranslateItem(
          this.editItem[0].key
          , this.editItem[2].value
          , true));
      } else {
        var element = this.enLanguage
          .find(current => current.key == this.editItem[0].key);
        if (element == null) {
          return;
        }
        element.value = this.editItem[0].value;

        element = this.faLanguage
          .find(current => current.key == this.editItem[0].key);
        if (element == null) {
          return;
        }
        element.value = this.editItem[0].value;

        element = this.frLanguage
          .find(current => current.key == this.editItem[0].key);
        if (element == null) {
          return;
        }
        element.value = this.editItem[0].value;

      }

      var backentJson = {};
      for (let index = 0; index < this.faLanguage.length; index++) {
        const element = this.faLanguage[index];

        if (element.key == null) {
          continue;
        }
        backentJson[element.key!] = element.value;
      }
      var theJSON = JSON.stringify(backentJson);
      this.exportFaLink = this.sanitizer.bypassSecurityTrustUrl("data:text/json;charset=UTF-8," + encodeURIComponent(theJSON));

      backentJson = {};
      for (let index = 0; index < this.enLanguage.length; index++) {
        const element = this.enLanguage[index];

        if (element.key == null) {
          continue;
        }
        backentJson[element.key!] = element.value;
      }
      var theJSON = JSON.stringify(backentJson);
      this.exportEnLink = this.sanitizer.bypassSecurityTrustUrl("data:text/json;charset=UTF-8," + encodeURIComponent(theJSON));

      backentJson = {};
      for (let index = 0; index < this.frLanguage.length; index++) {
        const element = this.frLanguage[index];

        if (element.key == null) {
          continue;
        }
        backentJson[element.key!] = element.value;
      }
      var theJSON = JSON.stringify(backentJson);
      this.exportFrLink = this.sanitizer.bypassSecurityTrustUrl("data:text/json;charset=UTF-8," + encodeURIComponent(theJSON));
      this.actionCompeleted=true;
    } catch (error) {
      
      this.logger.addException(error,true);
    }
    this.loading = false;
  }

  public copyTranslateCode(inputElement: any) {

  }
}
