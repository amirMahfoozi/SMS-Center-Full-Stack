import { BrowserModule } from '@angular/platform-browser';
import { NgModule,ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

import {NgbModule} from '@ng-bootstrap/ng-bootstrap';

import { HttpClientModule } from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';

import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { DashboardLayoutComponent } from './layouts/dashboard-layout/dashboard-layout.component';

import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { ForgotPasswordComponent } from './auth/pages/forgot-password/forgot-password.component';

import { FooterComponent } from './dashboard/components/footer/footer.component';
import { LanguageComponent } from './dashboard/components/language/language.component';
import { MenuComponent } from './dashboard/components/menu/menu.component';
import { NotificationComponent } from './dashboard/components/notification/notification.component';
import { QuickLinkComponent } from './dashboard/components/quick-link/quick-link.component';
import { UserLinkComponent } from './dashboard/components/user-link/user-link.component';
import { HomeComponent } from './dashboard/pages/home/home.component';
import { UserComponent } from './dashboard/pages/user/user.component';
import { LoadingComponent } from './components/loading/loading.component';
import { RoleComponent } from './dashboard/pages/role/role.component';
import { PrivilegeComponent } from './dashboard/pages/privilege/privilege.component';
import { CurrencyComponent } from './dashboard/pages/currency/currency.component';
import { TagComponent } from './dashboard/pages/tag/tag.component';
import { CountryComponent } from './dashboard/pages/country/country.component';
import { ProductTypeComponent } from './dashboard/pages/product-type/product-type.component';
import { UnitComponent } from './dashboard/pages/unit/unit.component';
import { ContractCompanyComponent } from './dashboard/pages/contract-company/contract-company.component';
import { CarrierComponent } from './dashboard/pages/carrier/carrier.component';
import { AccountComponent } from './dashboard/pages/account/account.component';
import { AgreementComponent } from './dashboard/pages/agreement/agreement.component';
import { SMSChannelComponent } from './dashboard/pages/smschannel/smschannel.component';
import { PartnerPortalSettingComponent } from './dashboard/pages/partner-portal-setting/partner-portal-setting.component';
import { OutgoingEmailAccountComponent } from './dashboard/pages/outgoing-email-account/outgoing-email-account.component';
import { JobComponent } from './dashboard/pages/job/job.component';
import { SystemSettingComponent } from './dashboard/pages/system-setting/system-setting.component';
import { TemplateEmailComponent } from './dashboard/pages/template-email/template-email.component';
import { TraceAnalyzerComponent } from './dashboard/pages/trace-analyzer/trace-analyzer.component';
import { ProductComponent } from './dashboard/pages/product/product.component';
import { SMSPOIComponent } from './dashboard/pages/smspoi/smspoi.component';
import { RegionComponent } from './dashboard/pages/region/region.component';
import { EmailRuleComponent } from './dashboard/pages/email-rule/email-rule.component';
import { AutoImpRuleComponent } from './dashboard/pages/auto-imp-rule/auto-imp-rule.component';
import { ServiceNotificationComponent } from './dashboard/pages/service-notification/service-notification.component';
import { CahrgeComponent } from './dashboard/pages/cahrge/cahrge.component';
import { InvoiceComponent } from './dashboard/pages/invoice/invoice.component';
import { InvoiceMappingComponent } from './dashboard/pages/invoice-mapping/invoice-mapping.component';
import { PaymentComponent } from './dashboard/pages/payment/payment.component';
import { PaymentMappingComponent } from './dashboard/pages/payment-mapping/payment-mapping.component';
import { RecurringFeeComponent } from './dashboard/pages/recurring-fee/recurring-fee.component';
import { RateCompilationComponent } from './dashboard/pages/rate-compilation/rate-compilation.component';
import { AutoRateCompilationComponent } from './dashboard/pages/auto-rate-compilation/auto-rate-compilation.component';
import { SmsPackComponent } from './dashboard/pages/sms-pack/sms-pack.component';
import { SmsPackUserSubscriptionComponent } from './dashboard/pages/sms-pack-user-subscription/sms-pack-user-subscription.component';
import { EDRComponent } from './dashboard/pages/edr/edr.component';
import { UpdateModalComponent } from './dashboard/components/update-modal/update-modal.component';
import { SuccessAlertComponent } from './dashboard/components/success-alert/success-alert.component';
import { CardLoadingComponent } from './dashboard/components/card-loading/card-loading.component';
import { SendSMSComponent } from './dashboard/pages/send-sms/send-sms.component';
import { OutBoxComponent } from './dashboard/pages/out-box/out-box.component';
import { TableComponent } from './dashboard/components/table/table.component';
import { SMSCampaignComponent } from './dashboard/pages/sms-campaign/smscampaign.component';
import { ContactComponent } from './dashboard/pages/contact/contact.component';
import { ContactGroupComponent } from './dashboard/pages/contact-group/contact-group.component';
import { LoadingPanelComponent } from './components/loading-panel/loading-panel.component';
import { AlertComponent } from './components/alert/alert.component';
import { NotAuthorizedComponent } from './pages/not-authorized/not-authorized.component';
import { SMSBoxComponent } from './dashboard/components/smsbox/smsbox.component';
import { AccountManagerComponent } from './dashboard/pages/account-manager/account-manager.component';
import { UserProfileComponent } from './dashboard/pages/user-profile/user-profile.component';
import { CalendarComponent } from './dashboard/pages/calendar/calendar.component';
import { HelpCenterComponent } from './dashboard/pages/help-center/help-center.component';
import { LegalInfoComponent } from './dashboard/pages/legal-info/legal-info.component';
import { BankAccountsComponent } from './dashboard/pages/bank-accounts/bank-accounts.component';
import { FinancialSettingsComponent } from './dashboard/pages/financial-settings/financial-settings.component';
import { RateNotificationPeriodComponent } from './dashboard/pages/rate-notification-period/rate-notification-period.component';
import { NotificationsComponent } from './dashboard/pages/notifications/notifications.component';
import { ChargeDetailComponent } from './dashboard/pages/charge-detail/charge-detail.component';
import { InvoicesExtentionComponent } from './dashboard/pages/invoices-extention/invoices-extention.component';
import { IncommingEmailAccountsComponent } from './dashboard/pages/incomming-email-accounts/incomming-email-accounts.component';
import { RateSheetParsingComponent } from './dashboard/pages/rate-sheet-parsing/rate-sheet-parsing.component';
import { ShortCodeComponent } from './dashboard/pages/short-code/short-code.component';
import { TextTemplateComponent } from './dashboard/pages/text-template/text-template.component';
import { NumberSegmentComponent } from './dashboard/pages/number-segment/number-segment.component';
import { ReplyTemplateComponent } from './dashboard/pages/reply-template/reply-template.component';
import { IncomingBillingParametersComponent } from './dashboard/pages/incoming-billing-parameters/incoming-billing-parameters.component';
import { RecurringFeesComponent } from './dashboard/pages/recurring-fees/recurring-fees.component';
import { HttpTransmitterConfigComponent } from './dashboard/pages/http-transmitter-config/http-transmitter-config.component';
import { ConfirmModalComponent } from './dashboard/components/confirm-modal/confirm-modal.component';
import { ChangePasswordComponent } from './dashboard/components/change-password/change-password.component';

import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {HttpClient} from '@angular/common/http';
import { TemplateCustomizerComponent } from './components/template-customizer/template-customizer.component';
import { SmsRatesSettingsComponent } from './dashboard/pages/sms-rates-settings/sms-rates-settings.component';
import { MessageLimitsComponent } from './dashboard/pages/message-limits/message-limits.component';
import { RouteContextComponent } from './dashboard/pages/route-context/route-context.component';
import { InsidePageNotFoundComponent } from './dashboard/components/inside-page-not-found/inside-page-not-found.component';
import { DataPickerComponent } from './dashboard/components/data-picker/data-picker.component';
import { TranslateEditorComponent } from './dashboard/pages/translate-editor/translate-editor.component';
import { UserTimeLineComponent } from './dashboard/components/user-time-line/user-time-line.component';
import { DatePipe } from '@angular/common';
import { ReportComponent } from './dashboard/components/report/report.component';
import { LineAreaChartComponent } from './dashboard/components/line-area-chart/line-area-chart.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { VersionTagComponent } from './dashboard/components/version-tag/version-tag.component';
import { DashboardComponent } from './dashboard/pages/dashboard/dashboard.component';
import { TourComponent } from './components/tour/tour.component';
import { InvoiceShowComponent } from './dashboard/pages/invoice-show/invoice-show.component';
import { AdminDashboardComponent } from './dashboard/pages/admin-dashboard/admin-dashboard.component';
import { TranslateDataPipe } from './pipe/translate-data.pipe';
import { MultiSelectDropdownComponent } from './dashboard/components/multi-select-dropdown/multi-select-dropdown.component';
import { ReportChartComponent } from './dashboard/components/report-chart/report-chart.component';
import { PartNumberComponent } from './dashboard/pages/part-number/part-number.component';
import { TotalSegmentComponent } from './dashboard/pages/total-segment/total-segment.component';
import { RefNumberComponent } from './dashboard/pages/ref-number/ref-number.component';
import { PriceClientComponent } from './dashboard/pages/price-client/price-client.component';
import { PriceVendorComponent } from './dashboard/pages/price-vendor/price-vendor.component';
import { MsgLengthComponent } from './dashboard/pages/msg-length/msg-length.component';
import { DeliveredComponent } from './dashboard/pages/delivered/delivered.component';
import { ReportedComponent } from './dashboard/pages/reported/reported.component';
import { QueuedComponent } from './dashboard/pages/queued/queued.component';
import { AttemptsComponent } from './dashboard/pages/attempts/attempts.component';
import { MarginPerAttemptsComponent } from './dashboard/pages/margin-per-attempts/margin-per-attempts.component';
import { MarginComponent } from './dashboard/pages/margin/margin.component';
import { MbrComponent } from './dashboard/pages/mbr/mbr.component';
import { TimeReportedComponent } from './dashboard/pages/time-reported/time-reported.component';
import { SentDelayComponent } from './dashboard/pages/sent-delay/sent-delay.component';
import { DeliveryDelayComponent } from './dashboard/pages/delivery-delay/delivery-delay.component';
import { TimeQueuedComponent } from './dashboard/pages/time-queued/time-queued.component';
import { SentComponent } from './dashboard/pages/sent/sent.component';
import { TranslateDateMonthPipe } from './pipe/translate-date-Month';
import { FileDropComponent } from './dashboard/components/file-drop/file-drop.component';
import { DialogConfirmComponent } from './dashboard/components/dialog-confirm/dialog-confirm.component';
import { ReportChartTableComponent } from './dashboard/components/report-chart-table/report-chart-table.component';
import { SmsLogComponent } from './dashboard/pages/sms-log/sms-log.component';
import { OutBoxReportComponent } from './dashboard/components/out-box-report/out-box-report.component';
import { UserAccountSettingComponent } from './dashboard/pages/user-account-setting/user-account-setting.component';
import { AccountBalanceComponent } from './dashboard/pages/account-balance/account-balance.component';
import { ApexChartGeneratorComponent } from './dashboard/components/apex-chart-generator/apex-chart-generator.component';
import { ChartTableComponent } from './dashboard/components/chart-table/chart-table.component';
import { PrivacyPolicyComponent } from './auth/pages/privacy-policy/privacy-policy.component';
import { CartableComponent } from './dashboard/components/cartable/cartable.component';
import {NgxPrintModule} from 'ngx-print';
import { UpdateEnumsComponent } from './dashboard/pages/update-enums/update-enums.component';
import { CartablePageComponent } from './dashboard/pages/cartable-page/cartable-page.component';
import { BalancePreviewComponent } from './dashboard/components/balance-preview/balance-preview.component';
import { APIDocumentaionComponent } from './dashboard/pages/apidocumentaion/apidocumentaion.component';
import { SMSAnalyticsSettingComponent } from './dashboard/pages/smsanalytics-setting/smsanalytics-setting.component';
import { RoutingRulesComponent } from './dashboard/pages/routing-rules/routing-rules.component';
import { DataImportComponent } from './dashboard/pages/data-import/data-import.component';
import { RoutingFeatureComponent } from './dashboard/pages/routing-feature/routing-feature.component';
import { SmsTranslationRuleComponent } from './dashboard/pages/sms-translation-rule/sms-translation-rule.component';
import { TestSystemComponent } from './dashboard/pages/test-system/test-system.component';
import { VolumeBasedDetailsComponent } from './dashboard/pages/volume-based-details/volume-based-details.component';
import { InvoiceTableComponent } from './dashboard/pages/invoice-table/invoice-table.component';
import { JsonDataPipe } from './pipe/json-data.pipe';
import { CurlDataPipe } from './pipe/curl-data.pipe';
import { ReadExcelComponent } from './dashboard/components/read-excel/read-excel.component';
import { MenuModelComponent } from './dashboard/pages/menu-model/menu-model.component';
import { TestTableComponent } from './dashboard/pages/test-table/test-table.component';
import { PCardComponent } from './dashboard/components/pcard/pcard.component';
import { PCardAlertComponent } from './dashboard/components/pcard-alert/pcard-alert.component';
import { PCardHelpButtonComponent } from './dashboard/components/pcard-help-button/pcard-help-button.component';
import { PCardControlBoxComponent } from './dashboard/components/pcard-control-box/pcard-control-box.component';
import { PCardHeaderComponent } from './dashboard/components/pcard-header/pcard-header.component';
import { PCardCreateButtonComponent } from './dashboard/components/pcard-create-button/pcard-create-button.component';
import { PCardPrintButtonComponent } from './dashboard/components/pcard-print-button/pcard-print-button.component';
import { PCardEditColumnButtonComponent } from './dashboard/components/pcard-edit-column-button/pcard-edit-column-button.component';
import { PCardReloadButtonComponent } from './dashboard/components/pcard-reload-button/pcard-reload-button.component';
import { PCardTableComponent } from './dashboard/components/pcard-table/pcard-table.component';
import { TableHeaderPipe } from './pipe/table-header';
import { NormalLenghtPipe } from './pipe/normal-lenght.pipe';
import { PPageBreadCrumbComponent } from './dashboard/components/ppage-bread-crumb/ppage-bread-crumb.component';
import { PCardTableSortabelButtonComponent } from './dashboard/components/pcard-table-sortabel-button/pcard-table-sortabel-button.component';
import { TreeViewComponent } from './dashboard/components/tree-view/tree-view.component';

@NgModule({
  declarations: [

    AppComponent,

    PageNotFoundComponent,
    AuthLayoutComponent,
    DashboardLayoutComponent,

    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,

    FooterComponent,
    LanguageComponent,
    MenuComponent,
    NotificationComponent,
    QuickLinkComponent,
    UserLinkComponent,

    HomeComponent,
    UserComponent,
    LoadingComponent,
    RoleComponent,
    PrivilegeComponent,
    CurrencyComponent,
    TagComponent,
    CountryComponent,
    ProductTypeComponent,
    UnitComponent,
    ContractCompanyComponent,
    CarrierComponent,
    AccountComponent,
    AgreementComponent,
    SMSChannelComponent,
    PartnerPortalSettingComponent,
    OutgoingEmailAccountComponent,
    JobComponent,
    SystemSettingComponent,
    TemplateEmailComponent,
    TraceAnalyzerComponent,
    ProductComponent,
    SMSPOIComponent,
    RegionComponent,
    EmailRuleComponent,
    AutoImpRuleComponent,
    ServiceNotificationComponent,
    CahrgeComponent,
    InvoiceComponent,
    InvoiceMappingComponent,
    PaymentComponent,
    PaymentMappingComponent,
    RecurringFeeComponent,
    RateCompilationComponent,
    AutoRateCompilationComponent,
    SmsPackComponent,
    SmsPackUserSubscriptionComponent,
    EDRComponent,
    UpdateModalComponent,
    SuccessAlertComponent,
    CardLoadingComponent,
    SendSMSComponent,
    OutBoxComponent,
    TableComponent,
    SMSCampaignComponent,
    ContactComponent,
    ContactGroupComponent,
    LoadingPanelComponent,
    AlertComponent,
    NotAuthorizedComponent,
    SMSBoxComponent,
    AccountManagerComponent,
    UserProfileComponent,
    CalendarComponent,
    HelpCenterComponent,
    LegalInfoComponent,
    BankAccountsComponent,
    FinancialSettingsComponent,
    RateNotificationPeriodComponent,
    NotificationsComponent,
    ChargeDetailComponent,
    InvoicesExtentionComponent,
    IncommingEmailAccountsComponent,
    RateSheetParsingComponent,
    ShortCodeComponent,
    TextTemplateComponent,
    NumberSegmentComponent,
    ReplyTemplateComponent,
    IncomingBillingParametersComponent,
    RecurringFeesComponent,
    HttpTransmitterConfigComponent,
    ConfirmModalComponent,
    ChangePasswordComponent,
    TemplateCustomizerComponent,
    SmsRatesSettingsComponent,
    MessageLimitsComponent,
    RouteContextComponent,
    InsidePageNotFoundComponent,
    DataPickerComponent,
    TranslateEditorComponent,
    UserTimeLineComponent,
    ReportComponent,
    LineAreaChartComponent,
    VersionTagComponent,
    DashboardComponent,
    TourComponent,
    InvoiceShowComponent,
    AdminDashboardComponent,
    TranslateDataPipe,
    TranslateDateMonthPipe,
    MultiSelectDropdownComponent,
    ReportChartComponent,
    PartNumberComponent,
    TotalSegmentComponent,
    RefNumberComponent,
    PriceClientComponent,
    PriceVendorComponent,
    MsgLengthComponent,
    DeliveredComponent,
    ReportedComponent,
    QueuedComponent,
    AttemptsComponent,
    MarginPerAttemptsComponent,
    MarginComponent,
    MbrComponent,
    TimeReportedComponent,
    SentDelayComponent,
    DeliveryDelayComponent,
    TimeQueuedComponent,
    SentComponent,
    FileDropComponent,
    DialogConfirmComponent,
    ReportChartTableComponent,
    SmsLogComponent,
    OutBoxReportComponent,
    UserAccountSettingComponent,
    AccountBalanceComponent,
    ApexChartGeneratorComponent,
    ChartTableComponent,
    PrivacyPolicyComponent,
    CartableComponent,
    UpdateEnumsComponent,
    CartablePageComponent,
    BalancePreviewComponent,
    APIDocumentaionComponent,
    SMSAnalyticsSettingComponent,
    RoutingRulesComponent,
    DataImportComponent,
    RoutingFeatureComponent,
    SmsTranslationRuleComponent,
    TestSystemComponent,
    VolumeBasedDetailsComponent,
    InvoiceTableComponent,
    JsonDataPipe,
    TableHeaderPipe,
    NormalLenghtPipe,
    CurlDataPipe,
    ReadExcelComponent,
    MenuModelComponent,
    TestTableComponent,
    PCardComponent,
    PCardAlertComponent,
    PCardHelpButtonComponent,
    PCardControlBoxComponent,
    PCardHeaderComponent,
    PCardCreateButtonComponent,
    PCardPrintButtonComponent,
    PCardEditColumnButtonComponent,
    PCardReloadButtonComponent,
    PCardTableComponent,
    PPageBreadCrumbComponent,
    PCardTableSortabelButtonComponent,
    TreeViewComponent,
  ],
  imports: [
    BrowserModule,
    NgxPrintModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgbModule,
    NgApexchartsModule,
    TranslateModule.forRoot({
      loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
      }
  })
  ],
  providers: [
    DatePipe
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}