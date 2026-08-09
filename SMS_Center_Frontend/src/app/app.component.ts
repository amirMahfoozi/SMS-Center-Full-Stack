import { Component, OnDestroy, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import * as Setting from '../assets/settings.json';
import { CookieService } from "ngx-cookie-service";

@Component({
    selector: '.app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
})

export class AppComponent implements OnInit, OnDestroy {
    public constructor(
        private translate: TranslateService,
        private cookieService: CookieService
    ) {
        const cultureCookieValue = this.cookieService.get('Culture');
        if (cultureCookieValue == '') {
            this.defaultCulture = this.data.culture[0];
        }
        else {
            this.defaultCulture = this.data.culture.filter(
                current => current.languageCultureName === cultureCookieValue)[0];
        }
        if (!this.defaultCulture) {
            this.defaultCulture = this.data.culture[0];
        }
        this.translate.setDefaultLang(this.defaultCulture.shorCode);
        this.translate.use(this.defaultCulture.shorCode);
    }

    public defaultCulture: any;
    public data: any = Setting;
    private digitObserver?: MutationObserver;
    private digitNormalizeTimer?: any;
    private normalizingDigits = false;
    private langSubscription: any;

    public ngOnInit(): void {
        this.applyCulture(this.defaultCulture);
        this.langSubscription = this.translate.onLangChange.subscribe(event => {
            const culture = this.data.culture.filter(current => current.shorCode === event.lang)[0] || this.defaultCulture;
            this.applyCulture(culture);
        });
        this.startDigitObserver();
        this.scheduleDigitNormalization();
    }

    public ngOnDestroy(): void {
        if (this.digitObserver) {
            this.digitObserver.disconnect();
        }
        if (this.langSubscription) {
            this.langSubscription.unsubscribe();
        }
    }

    private applyCulture(culture: any): void {
        const htmlTag = document.getElementsByTagName("html")[0];
        htmlTag.setAttribute('dir', culture?.IsRightToLeft ? 'rtl' : 'ltr');
        htmlTag.setAttribute('lang', culture?.shorCode || 'en');
        document.body.setAttribute('data-lang', culture?.shorCode || 'en');
        this.scheduleDigitNormalization();
    }

    private startDigitObserver(): void {
        if (typeof MutationObserver === 'undefined' || !document.body) {
            return;
        }
        this.digitObserver = new MutationObserver(() => this.scheduleDigitNormalization());
        this.digitObserver.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['value', 'placeholder', 'title', 'aria-label']
        });
    }

    private scheduleDigitNormalization(): void {
        if (this.digitNormalizeTimer) {
            window.clearTimeout(this.digitNormalizeTimer);
        }
        this.digitNormalizeTimer = window.setTimeout(() => this.normalizeDigitsForEnglish(), 30);
    }

    private normalizeDigitsForEnglish(): void {
        const lang = (document.documentElement.getAttribute('lang') || this.translate.currentLang || '').toLowerCase();
        if (lang.startsWith('fa')) {
            return;
        }
        if (this.normalizingDigits || !document.body) {
            return;
        }

        this.normalizingDigits = true;
        try {
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
                acceptNode: (node: Node) => {
                    const parent = node.parentElement;
                    if (!parent || ['SCRIPT', 'STYLE', 'TEXTAREA'].includes(parent.tagName)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return /[۰-۹٠-٩]/.test(node.textContent || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
                }
            });

            const nodes: Text[] = [];
            let current: Node | null = walker.nextNode();
            while (current) {
                nodes.push(current as Text);
                current = walker.nextNode();
            }
            nodes.forEach(node => node.nodeValue = this.toEnglishDigits(node.nodeValue || ''));

            const attrElements = document.body.querySelectorAll('input, textarea, [placeholder], [title], [aria-label]');
            attrElements.forEach((element: Element) => {
                ['placeholder', 'title', 'aria-label', 'value'].forEach(attribute => {
                    const value = element.getAttribute(attribute);
                    if (value && /[۰-۹٠-٩]/.test(value)) {
                        element.setAttribute(attribute, this.toEnglishDigits(value));
                    }
                });
            });
        } finally {
            this.normalizingDigits = false;
        }
    }

    private toEnglishDigits(value: string): string {
        const map: { [key: string]: string } = {
            '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
            '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
        };
        return value.replace(/[۰-۹٠-٩]/g, digit => map[digit] || digit);
    }

    public getRouteAnimationData(): void { }
}
