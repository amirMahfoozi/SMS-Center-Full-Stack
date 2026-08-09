import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layouts/dashboard-layout/dashboard-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { ForgotPasswordComponent } from './auth/pages/forgot-password/forgot-password.component';
import { HomeComponent } from './dashboard/pages/home/home.component';
import { UserComponent } from './dashboard/pages/user/user.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { RoleComponent } from './dashboard/pages/role/role.component';
import { PrivilegeComponent } from './dashboard/pages/privilege/privilege.component';
import { CurrencyComponent } from './dashboard/pages/currency/currency.component';
import { TagComponent } from './dashboard/pages/tag/tag.component';
import { ProductTypeComponent } from './dashboard/pages/product-type/product-type.component';
import { UnitComponent } from './dashboard/pages/unit/unit.component';
import { CountryComponent } from './dashboard/pages/country/country.component';
import { ContractCompanyComponent } from './dashboard/pages/contract-company/contract-company.component';
import { CarrierComponent } from './dashboard/pages/carrier/carrier.component';
import { AccountComponent } from './dashboard/pages/account/account.component';
import { AgreementComponent } from './dashboard/pages/agreement/agreement.component';
import { SMSChannel } from './dashboard/models/sms-channel';
import { SMSChannelComponent } from './dashboard/pages/smschannel/smschannel.component';
import { PartnerPortalSettingComponent } from './dashboard/pages/partner-portal-setting/partner-portal-setting.component';
import { OutgoingEmailAccountComponent } from './dashboard/pages/outgoing-email-account/outgoing-email-account.component';
import { JobComponent } from './dashboard/pages/job/job.component';
import { SystemSettingComponent } from './dashboard/pages/system-setting/system-setting.component';
import { TemplateEmailComponent } from './dashboard/pages/template-email/template-email.component';
import { TraceAnalyzerComponent } from './dashboard/pages/trace-analyzer/trace-analyzer.component';
import { ProductComponent } from './dashboard/pages/product/product.component';
import { SMSPOI } from './dashboard/models/sms-poi';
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
import { SendSMSComponent } from './dashboard/pages/send-sms/send-sms.component';
import { OutBoxComponent } from './dashboard/pages/out-box/out-box.component';
import { SMSCampaignComponent } from './dashboard/pages/sms-campaign/smscampaign.component';
import { ContactComponent } from './dashboard/pages/contact/contact.component';
import { ContactGroupComponent } from './dashboard/pages/contact-group/contact-group.component';
import { authGuard } from './auth.guard';
import { NotAuthorizedComponent } from './pages/not-authorized/not-authorized.component';
import { UserProfileComponent } from './dashboard/pages/user-profile/user-profile.component';
import { CalendarComponent } from './dashboard/pages/calendar/calendar.component';
import { HelpCenterComponent } from './dashboard/pages/help-center/help-center.component';
import { LegalInfoComponent } from './dashboard/pages/legal-info/legal-info.component';
import { BankAccountsComponent } from './dashboard/pages/bank-accounts/bank-accounts.component';
import { FinancialSettingsComponent } from './dashboard/pages/financial-settings/financial-settings.component';
import { AccountManagerComponent } from './dashboard/pages/account-manager/account-manager.component';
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
import { SmsRatesSettingsComponent } from './dashboard/pages/sms-rates-settings/sms-rates-settings.component';
import { MessageLimitsComponent } from './dashboard/pages/message-limits/message-limits.component';
import { RouteContextComponent } from './dashboard/pages/route-context/route-context.component';
import { InsidePageNotFoundComponent } from './dashboard/components/inside-page-not-found/inside-page-not-found.component';
import { TranslateEditorComponent } from './dashboard/pages/translate-editor/translate-editor.component';
import { DashboardComponent } from './dashboard/pages/dashboard/dashboard.component';
import { InvoiceShowComponent } from './dashboard/pages/invoice-show/invoice-show.component';
import { AdminDashboardComponent } from './dashboard/pages/admin-dashboard/admin-dashboard.component';
import { ReportChartComponent } from './dashboard/components/report-chart/report-chart.component';
import { MarginPerAttemptsComponent } from './dashboard/pages/margin-per-attempts/margin-per-attempts.component';
import { MarginComponent } from './dashboard/pages/margin/margin.component';
import { MbrComponent } from './dashboard/pages/mbr/mbr.component';
import { TimeReportedComponent } from './dashboard/pages/time-reported/time-reported.component';
import { SentDelayComponent } from './dashboard/pages/sent-delay/sent-delay.component';
import { DeliveryDelayComponent } from './dashboard/pages/delivery-delay/delivery-delay.component';
import { TimeQueuedComponent } from './dashboard/pages/time-queued/time-queued.component';
import { SentComponent } from './dashboard/pages/sent/sent.component';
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
import { SmsLogComponent } from './dashboard/pages/sms-log/sms-log.component';
import { UserAccountSettingComponent } from './dashboard/pages/user-account-setting/user-account-setting.component';
import { AccountBalanceComponent } from './dashboard/pages/account-balance/account-balance.component';
import { PrivacyPolicyComponent } from './auth/pages/privacy-policy/privacy-policy.component';
import { UpdateEnumsComponent } from './dashboard/pages/update-enums/update-enums.component';
import { CartablePageComponent } from './dashboard/pages/cartable-page/cartable-page.component';
import { APIDocumentaionComponent } from './dashboard/pages/apidocumentaion/apidocumentaion.component';
import { SMSAnalyticsSettingComponent } from './dashboard/pages/smsanalytics-setting/smsanalytics-setting.component';
import { RoutingRulesComponent } from './dashboard/pages/routing-rules/routing-rules.component';
import { DataImportComponent } from './dashboard/pages/data-import/data-import.component';
import { RoutingFeatureComponent } from './dashboard/pages/routing-feature/routing-feature.component';
import { SmsTranslationRuleComponent } from './dashboard/pages/sms-translation-rule/sms-translation-rule.component';
import { TestSystemComponent } from './dashboard/pages/test-system/test-system.component';
import { VolumeBasedDetailsComponent } from './dashboard/pages/volume-based-details/volume-based-details.component';
import { InvoiceTableComponent } from './dashboard/pages/invoice-table/invoice-table.component';
import { MenuModelComponent } from './dashboard/pages/menu-model/menu-model.component';

// **************************************************

// **************************************************

const routes: Routes = [
  //Site routes goes here 
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        title: 'Login',
        component: LoginComponent
      },
      {
        path: 'register',
        title: 'Register',
        component: RegisterComponent,
      },
      {
        path: 'privacypolicy',
        title: 'Privacy Policy',
        component: PrivacyPolicyComponent,
      },
      {
        path: 'forgotPassword',
        title: 'Forgot Password',
        component: ForgotPasswordComponent,
      }
    ]
  },

  //App routes goes here here
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: 'accountMapping',
        title: 'Account Mapping',
        component: AccountManagerComponent,
        canActivate: [authGuard],
      },
      {
        path: 'contact',
        title: 'Contact',
        component: ContactComponent,
        canActivate: [authGuard],
      },
      {
        path: 'userAccountSetting',
        title: 'User Account Setting',
        component: UserAccountSettingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'balance',
        title: 'Balance and Credit',
        component: AccountBalanceComponent,
        canActivate: [authGuard],
      },
      {
        path: 'credit',
        redirectTo: 'balance',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        title: 'Dashboard',
        component: DashboardComponent,
        canActivate: [authGuard],
      },
      {
        path: 'AdminDashboard',
        title: 'Admin Dashboard',
        component: AdminDashboardComponent,
        canActivate: [authGuard],
      },
      {
        path: 'MarginPerAttempts',
        title: 'Margin Per Attempts',
        component: MarginPerAttemptsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Margin',
        title: 'Margin',
        component: MarginComponent,
        canActivate: [authGuard],
      },
      {
        path: 'margin',
        title: 'Margin',
        component: MarginComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Mbr',
        title: 'Mbr',
        component: MbrComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TimeReported',
        title: 'Time Reported',
        component: TimeReportedComponent,
        canActivate: [authGuard],
      },
      {
        path: 'DeliveryDelay',
        title: 'Delivery Delay',
        component: DeliveryDelayComponent,
        canActivate: [authGuard],
      },
      {
        path: 'SentDelay',
        title: 'Sent Delay',
        component: SentDelayComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TimeQueued',
        title: 'Time Queued',
        component: TimeQueuedComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Sent',
        title: 'Sent',
        component: SentComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ReportChart',
        title: 'Report Chart',
        component: ReportChartComponent,
        canActivate: [authGuard],
      },
      {
        path: 'PartNumber',
        title: 'Part Number',
        component: PartNumberComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TotalSegment',
        title: 'Total Segment',
        component: TotalSegmentComponent,
        canActivate: [authGuard],
      },
      {
        path: 'MenuModel',
        title: 'Menu Model',
        component: MenuModelComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Cartable',
        title: 'Cartable',
        component: CartablePageComponent,
        canActivate: [authGuard],
      },
      {
        path: 'cartable',
        title: 'Cartable',
        component: CartablePageComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RefNumber',
        title: 'Refrence Number',
        component: RefNumberComponent,
        canActivate: [authGuard],
      },
      {
        path: 'PriceClient',
        title: 'Price Client',
        component: PriceClientComponent,
        canActivate: [authGuard],
      },
      {
        path: 'PriceVendor',
        title: 'Price Vendor',
        component: PriceVendorComponent,
        canActivate: [authGuard],
      },
      {
        path: 'MsgLength',
        title: 'Message Length',
        component: MsgLengthComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Delivered',
        title: 'Delivered',
        component: DeliveredComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Reported',
        title: 'Reported',
        component: ReportedComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Queued',
        title: 'Queued',
        component: QueuedComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Attempts',
        title: 'Attempts',
        component: AttemptsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RateNotificationPeriod',
        title: 'Rate Notification Period',
        component: RateNotificationPeriodComponent,
        canActivate: [authGuard],
      },
      {
        path: 'IncommingEmailAccounts',
        title: 'Incomming Email Accounts',
        component: IncommingEmailAccountsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RateSheetParsing',
        title: 'Rate Sheet Parsing',
        component: RateSheetParsingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ShortCode',
        title: 'Short Code',
        component: ShortCodeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ReplyTemplate',
        title: 'Reply Template',
        component: ReplyTemplateComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RecurringFees',
        title: 'Recurring Fees',
        component: RecurringFeesComponent,
        canActivate: [authGuard],
      },
      {
        path: 'HttpTransmitterConfig',
        title: 'Http Transmitter Config',
        component: HttpTransmitterConfigComponent,
        canActivate: [authGuard],
      },
      {
        path: 'IncomingBillingParameters',
        title: 'Incoming Billing Parameters',
        component: IncomingBillingParametersComponent,
        canActivate: [authGuard],
      },
      {
        path: 'NumberSegment',
        title: 'Number Segment',
        component: NumberSegmentComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ServiceNotifications',
        title: 'Service Notifications',
        component: ServiceNotificationComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TextTemplate',
        title: 'Text Template',
        component: TextTemplateComponent,
        canActivate: [authGuard],
      },
      {
        path: 'InvoicesExtention',
        title: 'Invoices Extention',
        component: InvoicesExtentionComponent,
        canActivate: [authGuard],
      },
      {
        path: 'InvoicesTable',
        title: 'Invoices Table',
        component: InvoiceTableComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ChargeDetail',
        title: 'Charge Detail',
        component: ChargeDetailComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Notifications',
        title: 'Notifications',
        component: NotificationsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'notifications',
        title: 'Notifications',
        component: NotificationsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'BankAccounts',
        title: 'Bank Accounts',
        component: BankAccountsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'FinancialSettings',
        title: 'Financial Settings',
        component: FinancialSettingsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'legalinfo',
        title: 'Legal Info',
        component: LegalInfoComponent,
        canActivate: [authGuard],
      },
      {
        path: 'helpCenter',
        title: 'Help Center',
        component: HelpCenterComponent,
        canActivate: [authGuard],
      },
      {
        path: 'userprofile',
        title: 'User Profile',
        component: UserProfileComponent,
        canActivate: [authGuard],
      },
      {
        path: 'calendar',
        title: 'Calendar',
        component: CalendarComponent,
        canActivate: [authGuard],
      },
      {
        path: 'contactgroup',
        title: 'Contact Group',
        component: ContactGroupComponent,
        canActivate: [authGuard],
      },
      {
        path: 'smscampaign',
        title: 'SMS Campaign',
        component: SMSCampaignComponent,
        canActivate: [authGuard],
      },
      {
        path: 'sendSMS',
        title: 'Send SMS',
        component: SendSMSComponent,
        canActivate: [authGuard],
      },
      {
        path: 'outbox',
        title: 'Out Box',
        component: OutBoxComponent,
        canActivate: [authGuard],
      },
      {
        path: 'SMSLog',
        title: 'SMS Log',
        component: SmsLogComponent,
        canActivate: [authGuard],
      },
      {
        path: 'home',
        title: 'Home',
        component: HomeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Home',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'user',
        title: 'User',
        component: UserComponent,
        canActivate: [authGuard],
      },
      {
        path: 'role',
        title: 'Role',
        component: RoleComponent,
        canActivate: [authGuard],
      },
      {
        path: 'privilege',
        title: 'Privilege',
        component: PrivilegeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ProductType',
        title: 'Product Type',
        component: ProductTypeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'smspoi',
        title: 'SMS POI',
        component: SMSPOIComponent,
        canActivate: [authGuard],
      },
      {
        path: 'unit',
        title: 'Unit',
        component: UnitComponent,
        canActivate: [authGuard],
      },
      {
        path: 'smspack',
        title: 'SMS Pack',
        component: SmsPackComponent,
        canActivate: [authGuard],
      },
      {
        path: 'smspacksubscription',
        title: 'SMS Pack Sub Scription',
        component: SmsPackUserSubscriptionComponent,
        canActivate: [authGuard],
      },
      {
        path: 'autoratecompilation',
        title: 'Auto Rate Compilation',
        component: AutoRateCompilationComponent,
        canActivate: [authGuard],
      },
      {
        path: 'invoicemapping',
        title: 'Invoice Mapping',
        component: InvoiceMappingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'recurringfee',
        title: 'Recurring Fee',
        component: RecurringFeeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ratecompilation',
        title: 'Rate Compilation',
        component: RateCompilationComponent,
        canActivate: [authGuard],
      },
      {
        path: 'updateEnum',
        title: 'Update Enum',
        component: UpdateEnumsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'ApiDocumentation',
        title: 'Api Documentation',
        component: APIDocumentaionComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RoutingRules',
        title: 'Routing Rules',
        component: RoutingRulesComponent,
        canActivate: [authGuard],
      },
      {
        path: 'VolumeBasedDetails',
        title: 'Volume Based Details',
        component: VolumeBasedDetailsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'DataImport',
        title: 'Data Import',
        component: DataImportComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TestSystem',
        title: 'Test System',
        component: TestSystemComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RoutingFeatures',
        title: 'Routing Features',
        component: RoutingFeatureComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TranslationRules',
        title: 'Translation Rules',
        component: SmsTranslationRuleComponent,
        canActivate: [authGuard],
      },
      {
        path: 'Analytics',
        title: 'Analytics',
        component: SMSAnalyticsSettingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'payment',
        title: 'Payment',
        component: PaymentComponent,
        canActivate: [authGuard],
      },
      {
        path: 'paymentmapping',
        title: 'Payment Mapping',
        component: PaymentMappingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'charge',
        title: 'Charge',
        component: CahrgeComponent,
        canActivate: [authGuard],
      },
      {
        path: 'invoice',
        title: 'Invoice',
        component: InvoiceComponent,
        canActivate: [authGuard],
      },
      {
        path: 'invoiceshow',
        title: 'Invoice Show',
        component: InvoiceShowComponent,
        canActivate: [authGuard],
      },
      {
        path: 'servicenotification',
        title: 'Service Notification',
        component: ServiceNotificationComponent,
        canActivate: [authGuard],
      },
      {
        path: 'emailrule',
        title: 'Email Rule',
        component: EmailRuleComponent,
        canActivate: [authGuard],
      },
      {
        path: 'autoimprule',
        title: 'Auto IMP Rule',
        component: AutoImpRuleComponent,
        canActivate: [authGuard],
      },
      {
        path: 'SmsRatesSettings',
        title: 'Sms Rates Settings',
        component: SmsRatesSettingsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'region',
        title: 'Region',
        component: RegionComponent,
        canActivate: [authGuard],
      },
      {
        path: 'RouteContext',
        title: 'Route Context',
        component: RouteContextComponent,
        canActivate: [authGuard],
      },
      {
        path: 'MessageLimits',
        title: 'Message Limits',
        component: MessageLimitsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'product',
        title: 'Product',
        component: ProductComponent,
        canActivate: [authGuard],
      },
      {
        path: 'edr',
        title: 'EDR',
        component: EDRComponent,
        canActivate: [authGuard],
      },
      {
        path: 'tag',
        title: 'Tag',
        component: TagComponent,
        canActivate: [authGuard],
      },
      {
        path: 'job',
        title: 'Job',
        component: JobComponent,
        canActivate: [authGuard],
      },
      {
        path: 'TranslateEditor',
        title: 'Translate Editor',
        component: TranslateEditorComponent,
        canActivate: [authGuard],
      },
      {
        path: 'traceanalyzer',
        title: 'Trace Analyzer',
        component: TraceAnalyzerComponent,
        canActivate: [authGuard],
      },
      {
        path: 'systemsetting',
        title: 'System Setting',
        component: SystemSettingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'templateemail',
        title: 'Template Email',
        component: TemplateEmailComponent,
        canActivate: [authGuard],
      },
      {
        path: 'country',
        title: 'Country',
        component: CountryComponent,
        canActivate: [authGuard],
      },
      {
        path: 'partnerportalsettings',
        title: 'Partner Portal Settings',
        component: PartnerPortalSettingComponent,
        canActivate: [authGuard],
      },
      {
        path: 'outgoingemailaccountcomponent',
        title: 'Outgoing Email Aaccount',
        component: OutgoingEmailAccountComponent,
        canActivate: [authGuard],
      },
      {
        path: 'carrier',
        title: 'Carrier',
        component: CarrierComponent,
        canActivate: [authGuard],
      },
      {
        path: 'smschannel',
        title: 'SMS Channel',
        component: SMSChannelComponent,
        canActivate: [authGuard],
      },
      {
        path: 'account',
        title: 'Account',
        component: AccountComponent,
        canActivate: [authGuard],
      },
      {
        path: 'agreement',
        title: 'Agreement',
        component: AgreementComponent,
        canActivate: [authGuard],
      },
      {
        path: 'contract-company',
        title: 'Contract Company',
        component: ContractCompanyComponent,
        canActivate: [authGuard],
      },
      {
        path: 'currency',
        title: 'Currency',
        component: CurrencyComponent,
        canActivate: [authGuard],
      },

      { path: 'admindashboard', title: 'Admin Dashboard', component: AdminDashboardComponent, canActivate: [authGuard] },
      { path: 'reportchart', title: 'Report Chart', component: ReportChartComponent, canActivate: [authGuard] },
      { path: 'deliverydelay', title: 'Delivery Delay', component: DeliveryDelayComponent, canActivate: [authGuard] },
      { path: 'routingrules', title: 'Routing Rules', component: RoutingRulesComponent, canActivate: [authGuard] },
      { path: 'routecontext', title: 'Route Context', component: RouteContextComponent, canActivate: [authGuard] },
      { path: 'dataimport', title: 'Data Import', component: DataImportComponent, canActivate: [authGuard] },
      { path: 'menumodel', title: 'Menu Model', component: MenuModelComponent, canActivate: [authGuard] },
      { path: 'servicenotifications', title: 'Service Notifications', component: ServiceNotificationComponent, canActivate: [authGuard] },
      { path: 'shortcode', title: 'Short Code', component: ShortCodeComponent, canActivate: [authGuard] },
      { path: 'smslog', title: 'SMS Log', component: SmsLogComponent, canActivate: [authGuard] },
      {
        path:'**',
        title:'۴۰۴',
        component:InsidePageNotFoundComponent
      }
    ]
  },

  {
    path:'notauthorized',
    title:'Not Authorized',
    component:NotAuthorizedComponent
  },

  {
    path:'**',
    title:'۴۰۴',
    component:PageNotFoundComponent
  }
  
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
  ],
  exports: [
    RouterModule
  ],
})
export class AppRoutingModule { }
