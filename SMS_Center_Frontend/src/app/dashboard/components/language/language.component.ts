import { Component, Input } from '@angular/core';
import * as Setting from '../../../../assets/settings.json';
import { TranslateService } from "@ngx-translate/core";
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: '<language>',
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.css']

})



export class LanguageComponent {

  @Input() classSize!: string;
  @Input() needAnimation!: boolean;


  constructor(private translate: TranslateService
    , private cookieService: CookieService
  ) {
    var cultureCookieValue = this.cookieService.get('Culture');
    if (cultureCookieValue == '') {
      this.thisCulture = this.data.culture[0];
    }
    else {
      this.thisCulture = this.data.culture.filter(
        current => current.languageCultureName === cultureCookieValue)[0];
    }
    if (this.thisCulture == null) {
      this.thisCulture = this.data.culture[0];
    }
  }
  

  public thisCulture: any;
  public data: any = Setting;

  public changeCulture(language: string) {
    this.translate.use(language);
    this.thisCulture = this.data.culture.filter(
      current => current.shorCode === language)[0];

    var htmlTag = document.getElementsByTagName("html")[0];
    if (this.thisCulture.IsRightToLeft) {
      htmlTag.setAttribute('dir', 'rtl');
    } else {
      htmlTag.setAttribute('dir', 'ltr');
    }
    htmlTag.setAttribute('lang', this.thisCulture.shorCode);
    document.body.setAttribute('data-lang', this.thisCulture.shorCode);
    this.cookieService.set('Culture', this.thisCulture.languageCultureName);
  }
}
