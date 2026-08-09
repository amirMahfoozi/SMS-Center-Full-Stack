// **************************************************
import { Injectable } from '@angular/core';
import { Dropdown } from '../models/dropdown';
import * as Enums from './../../assets/Enums.json';
import { UserApiService } from '../dashboard/services/user-api.service';
import { ApiRequestModel } from '../models/api-request-model';
import { LoggerService } from './logger.service';
// **************************************************

@Injectable({
  providedIn: 'root',
})

export class DropdownService {

  public constructor(
    private logger: LoggerService
    ) {

  }

  public enumsList: any[] = Enums;
  
  public getUrl(fieldDatatype: string): string {
    switch (fieldDatatype) {
      case `Carrier.id`:
        return `Carrier?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Region.id`:
        return `Region?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `SmsRatesSettings.id`:
        return `SmsRatesSettings?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `RouteContext.id`:
        return `RouteContext?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cMessageLimits.idu003e`:
        return `MessageLimits?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cSmsPoi.idu003e`:
        return `SmsPoi?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cTagent.idu003e`:
        return `Tagent.id?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cSmsPoi.idu003e`:
        return `SmsPoi.id?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cCarrier.idu003e`:
        return `Carrier?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Accountent.id`:
        return `Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cAccountent.idu003e`:
        return `Accountent?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ContractCompany.id`:
        return `ContractCompany?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Product.id`:
        return `Product?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ProductType.id`:
        return `ProductType?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Userent.id`:
        return `Userent?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `SmsChannel.id`:
        return `SmsChannel?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cRolestore.idu003e`:
        return `Rolestore?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cPrivilegestore.idu003e`:
        return `Privilegestore?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Units.id`:
        return `Units?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Country.id`:
        return `Country?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `CurrencyUnit.id`:
        return `CurrencyUnit?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Invoice.id`:
        return `Invoice?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `RateNotificationPeriod.id`:
        return `RateNotificationPeriod?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `IncommingEmailAccounts.id`:
        return `IncommingEmailAccounts?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Payments.id`:
        return `Payments?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `BankAccounts.id`:
        return `BankAccounts?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `RecurringFees.id`:
        return `RecurringFees?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `HttpTransmitterConfig.id`:
        return `HttpTransmitterConfig?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `RateSheetParsing.id`:
        return `RateSheetParsing?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cProduct.idu003e`:
        return `Product?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Notifications.id`:
        return `Notifications?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cChargeDetail.idu003e`:
        return `ChargeDetail?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cInvoicesExtention.idu003e`:
        return `InvoicesExtention?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `FinancialSettings.id`:
        return `FinancialSettings?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `LegalInfo.id`:
        return `LegalInfo?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `SmsCampaign.id`:
        return `SmsCampaign?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cContact.idu003e`:
        return `Contact?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `Contact.id`:
        return `Contact?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ShortCode.id`:
        return `ShortCode?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ContactGroup.id`:
        return `ContactGroup?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `TextTemplate.id`:
        return `TextTemplate?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `IncomingBillingParameters.id`:
        return `IncomingBillingParameters?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `NumberSegment.id`:
        return `NumberSegment?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cStaticOptions.idu003e`:
        return `StaticOptions?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cDestinationList.idu003e`:
        return `DestinationList?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cDynamicOptions.idu003e`:
        return `DynamicOptions?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cReplyTemplate.idu003e`:
        return `ReplyTemplate?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cSmsChannel.idu003e`:
        return `SmsChannel?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cBankAccountsu003e` :
        return `BankAccounts?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      case `ArrayListu003cVolumeIntervals.idu003e` :
        return `VolumeIntervals?orderBy=&direction=&page=0&size=1000&paginate=false&search=`;

      default:
        return ``;
    }
  }

  public getLabel(fieldDatatype: string): string {
    switch (fieldDatatype) {
      case `Country.id`:
        return `countryName`;

      case `Product.id`:
        return `friendlyName`;

      case `Region.id`:
        return `name`;

      // case `ContractCompany.id`:
      //   return `carrierId`;

      case `Userent.id`:
        return `email`;

      case `SmsChannel.id`:
        return `name`;

        case `BankAccounts.id`:
          return `defaultBankAccount`;

      case `Carrier.id`:
        return `name`;

        case `ArrayListu003cCarrier.idu003e`:
        return `name`;

      case `CurrencyUnit.id`:
        return `displayName`;

      case `Accountent.id`:
        return `accountName`;

      case `SmsRatesSettings.id`:
        return `defaultNetworkMarkers`;

      case `ArrayListu003cTagent.idu003e`:
        return `name`;

      case `ArrayListu003cSmsPoi.idu003e`:
        return `channelId`;

      case `ArrayListu003cMessageLimits.idu003e`:
        return `limitField`;

      case `IncommingEmailAccounts.id`:
        return `email`;

      case `RateSheetParsing.id`:
        return `friendlyName`;

      case `ArrayListu003cAccountent.idu003e`:
        return `accountManager`;

      case `ArrayListu003cRolestore.idu003e`:
        return `friendlyName`;

      case `Units.id`:
        return `unitName`;

      case `ArrayListu003cCarrier.idu003e`:
        return `name`;

      case `ContractCompany.id`:
        return `invoiceFilenamePattern`;

      case `ArrayListu003cContact.idu003e`:
        return `phone`;

        case `ArrayListu003cBankAccountsu003e` :
          return `defaultBankAccount`;

        
      default:
        return ``;
    }
  }

  public getEnum2(fieldDatatype: string): Dropdown[] {
    const dropdown: Dropdown[] = [];
    switch (fieldDatatype) {
      case `ServerTypeEnum`:
        dropdown.push(
          new Dropdown('Default_', 'Default_'),
          new Dropdown('Billing_', 'Billing_'),
          new Dropdown('Rates_', 'Rates_'),
          new Dropdown('Technical_', 'Technical_'),
          new Dropdown('Reports_', 'Reports_'),
          new Dropdown('Partnerportal_', 'Partnerportal_'),
          new Dropdown('Servicenotification_', 'Servicenotification_'),
        );
        return dropdown;
      case `InterfaceTypeEnum`:
        dropdown.push(
          new Dropdown('SmsRateImport', 'SmsRateImport'),
          new Dropdown('VoicerAteImport', 'VoicerAteImport'),
        );
        return dropdown;
      case `SmsNpiEnum`:
        dropdown.push(
          new Dropdown('Unknown0', 'Unknown0'),
          new Dropdown('Setdntelephonenumberingplane163e1641', 'Setdntelephonenumberingplane163e1641'),
          new Dropdown('Datanumberingplanx1213', 'Datanumberingplanx1213'),
          new Dropdown('Telexnumberingplanf694', 'Telexnumberingplanf694'),
          new Dropdown('Landmobilee2126', 'Landmobilee2126'),
          new Dropdown('Nationalnumberingplan8', 'Nationalnumberingplan8'),
          new Dropdown('Privatenumberingplan9', 'Privatenumberingplan9'),
          new Dropdown('Ermesnumberingplanetsideps301310', 'Ermesnumberingplanetsideps301310'),
          new Dropdown('Internetip13', 'Internetip13'),
          new Dropdown('Wapclientidtobedefinedbywapforum18', 'Wapclientidtobedefinedbywapforum18'),
        );
        return dropdown;
      case `SmsTonEnum`:
        dropdown.push(
          new Dropdown('Unknown0', 'Unknown0'),
          new Dropdown('International1', 'International1'),
          new Dropdown('National2', 'National2'),
          new Dropdown('Networkspecific3', 'Networkspecific3'),
          new Dropdown('Subscribernumber4', 'Subscribernumber4'),
          new Dropdown('Alphanumeric5', 'Alphanumeric5'),
          new Dropdown('Abbreviated6', 'Abbreviated6'),
        );
        return dropdown;
      case `DuplicateDestNumberImportEnum`:
        dropdown.push(
          new Dropdown('Ignoreduplicates1', 'Ignoreduplicates1'),
          new Dropdown('Updatenumbertagsonly2', 'Updatenumbertagsonly2'),
          new Dropdown('Updatetagsandcontactdata3', 'Updatetagsandcontactdata3'),
        );
        return dropdown;
      case `LongMessageSplitModeEnum`:
        dropdown.push(
          new Dropdown('Splitudh', 'Splitudh'),
          new Dropdown('SplitsAr', 'SplitsAr'),
          new Dropdown('MessagePayload', 'MessagePayload'),
          new Dropdown('Cut', 'Cut'),
        );
        return dropdown;
      case `SegmentBillingModeForNewWebCenterClientsEnum`:
        dropdown.push(
          new Dropdown('Billbymessagesexcludevendorswithsegmentbilling1', 'Billbymessagesexcludevendorswithsegmentbilling1'),
          new Dropdown('Billbymessagesincludevendorswithsegmentbilling2', 'Billbymessagesincludevendorswithsegmentbilling2'),
          new Dropdown('Billbysegmentscalculateroutingratebymessage3', 'Billbysegmentscalculateroutingratebymessage3'),
          new Dropdown('Billandcalculateroutingratesbysegments4', 'Billandcalculateroutingratesbysegments4'),
          new Dropdown('Billbymessagessegmentsdependingonvendormode5', 'Billbymessagessegmentsdependingonvendormode5'),
        );
        return dropdown;
      case `WholeSalePortalAccessModeEnum`:
        dropdown.push(
          new Dropdown('Readwrite1', 'Readwrite1'),
          new Dropdown('Readonly2', 'Readonly2'),
        );
        return dropdown;
      case `PartnerDirectionEnum`:
        dropdown.push(
          new Dropdown('Client', 'Client'),
          new Dropdown('Vendor', 'Vendor'),
        );
        return dropdown;
      case `BindTypeEnum`:
        dropdown.push(
          new Dropdown('Tx', 'Tx'),
          new Dropdown('Rx', 'Rx'),
          new Dropdown('Txrx', 'Txrx'),
        );
        return dropdown;
      case `InputProtocolEnum`:
        dropdown.push(
          new Dropdown('Tx', 'Tx'),
          new Dropdown('Rx', 'Rx'),
          new Dropdown('Txrx', 'Txrx'),
        );
        return dropdown;
      case `IpStrategyEnum`:
        dropdown.push(
          new Dropdown('None', 'None'),
          new Dropdown('WhiteList', 'WhiteList'),
          new Dropdown('Blacklist', 'Blacklist'),
        );
        return dropdown;
      case `UserTypeEnum`:
        dropdown.push(
          new Dropdown('Admin', 'Admin'),
          new Dropdown('Reseller', 'Reseller'),
          new Dropdown('Userent', 'Userent'),
        );
        return dropdown;
      case `UserKindEnum`:
        dropdown.push(
          new Dropdown('Owner', 'Owner'),
          new Dropdown('Administrator', 'Administrator'),
          new Dropdown('Developer', 'Developer'),
          new Dropdown('BillingManager', 'BillingManager'),
        );
        return dropdown;
      case `AuthProviderEnum`:
        dropdown.push(
          new Dropdown('Owner', 'Owner'),
          new Dropdown('Administrator', 'Administrator'),
          new Dropdown('Developer', 'Developer'),
          new Dropdown('BillingManager', 'BillingManager'),
        );
        return dropdown;
      case `ChargeTypeEnum`:
        dropdown.push(
          new Dropdown('Manual', 'Manual'),
          new Dropdown('Auto', 'Auto'),
        );
        return dropdown;
      case `ChargeDirectionEnum`:
        dropdown.push(
          new Dropdown('Payable', 'Payable'),
          new Dropdown('Receivable', 'Receivable'),
        );
        return dropdown;
      case `InvoiceStableDocumentTypeEnum`:
        dropdown.push(
          new Dropdown('InvoiceFromPartner', 'InvoiceFromPartner'),
          new Dropdown('InvoiceToPartner', 'InvoiceToPartner'),
          new Dropdown('CreditNoteFromPartner', 'CreditNoteFromPartner'),
          new Dropdown('CreditNoteToPartner', 'CreditNoteToPartner'),
        );
        return dropdown;
      case `InvoiceStableStatusEnum`:
        dropdown.push(
          new Dropdown('Draft_', 'Draft_'),
          new Dropdown('Sent_', 'Sent_'),
          new Dropdown('Delivered_', 'Delivered_'),
          new Dropdown('Registered_', 'Registered_'),
          new Dropdown('Insignificant_', 'Insignificant_'),
          new Dropdown('Disputed_', 'Disputed_'),
        );
        return dropdown;
      case `PaymentStatusEnum`:
        dropdown.push(
          new Dropdown('PaymentExpected', 'PaymentExpected'),
          new Dropdown('PaidInfUll', 'PaidInfUll'),
          new Dropdown('PartiallyPaid', 'PartiallyPaid'),
          new Dropdown('NotSent', 'NotSent'),
          new Dropdown('Overdue', 'Overdue'),
        );
        return dropdown;
      case `ProductTypeEnum`:
        dropdown.push(
          new Dropdown('BalanceCorrection', 'BalanceCorrection'),
          new Dropdown('Hlr', 'Hlr'),
          new Dropdown('SmsSend', 'SmsSend'),
          new Dropdown('SmsPack', 'SmsPack'),
          new Dropdown('Voice', 'Voice'),
          new Dropdown('VoicePack', 'VoicePack'),
        );
        return dropdown;
      case `CreateChargeAtEnum`:
        dropdown.push(
          new Dropdown('Delimited', 'Delimited'),
          new Dropdown('JsOn', 'JsOn'),
        );
        return dropdown;
      case `ApplyNewRatesToEnum`:
        dropdown.push(
          new Dropdown('AllDestinations', 'AllDestinations'),
          new Dropdown('ActiveDestinations', 'ActiveDestinations'),
          new Dropdown('InactiveDestinations', 'InactiveDestinations'),
        );
        return dropdown;
      case `RateWithInCountryEnum`:
        dropdown.push(
          new Dropdown('Default_', 'Default_'),
          new Dropdown('Minimum_', 'Minimum_'),
          new Dropdown('Average_', 'Average_'),
          new Dropdown('Maximum_', 'Maximum_'),
        );
        return dropdown;
      case `RateWithInOneProductAndMCCMNCEnum`:
        dropdown.push(
          new Dropdown('Minimum', 'Minimum'),
          new Dropdown('Average', 'Average'),
          new Dropdown('Maximum', 'Maximum'),
        );
        return dropdown;
      case `StatsParametersEnum`:
        dropdown.push(
          new Dropdown('GathersTatsFromTo', 'GathersTatsFromTo'),
          new Dropdown('VolUmEaSrDlrGreaterThan', 'VolUmEaSrDlrGreaterThan'),
          new Dropdown('IgnoresTatIsTicFiltersIfNosuItaBlEvenDors', 'IgnoresTatIsTicFiltersIfNosuItaBlEvenDors'),
        );
        return dropdown;
      case `VendorScopeEnum`:
        dropdown.push(
          new Dropdown('Inclusive', 'Inclusive'),
          new Dropdown('Exclusive', 'Exclusive'),
        );
        return dropdown;
      case `CloseTypeEnum`:
        dropdown.push(
          new Dropdown('UpdateOnlyRatesForFullyMatchingBreakouts', 'UpdateOnlyRatesForFullyMatchingBreakouts'),
          new Dropdown('ClosenOnMatchingBreakouts', 'ClosenOnMatchingBreakouts'),
        );
        return dropdown;
      case `SmsCampaignTypeEnum`:
        dropdown.push(
          new Dropdown('OneToaLlFile', 'OneToaLlFile'),
          new Dropdown('One_to_one_file', 'One_to_one_file'),
          new Dropdown('One_to_all_segment', 'One_to_all_segment'),
        );
        return dropdown;

      case `RateNotificationEnum`:
        dropdown.push(
          new Dropdown('NotSent', 'NotSent'),
          new Dropdown('ShortReport', 'ShortReport'),
          new Dropdown('FullReport', 'FullReport'),
        );
        return dropdown;

      case `SmsCampaignStatusEnum`:
        dropdown.push(
          new Dropdown('Status_not_send', 'Status_not_send'),
          new Dropdown('Status_running', 'Status_running'),
          new Dropdown('Status_sent', 'Status_sent'),
          new Dropdown('Status_filenotfound', 'Status_filenotfound'),
          new Dropdown('Status_in_queue', 'Status_in_queue'),
          new Dropdown('Status_timeout', 'Status_timeout'),
          new Dropdown('Status_error', 'Status_error'),
        );
        return dropdown;

      case `ChargeGroupingModeEnum`:
        dropdown.push(
          new Dropdown('SeparateInvoicesForClientAndVendorsIde', 'SeparateInvoicesForClientAndVendorsIde'),
          new Dropdown('SeparateInvoicesForeAchProduct', 'SeparateInvoicesForeAchProduct'),
          new Dropdown('SeparateChargesWithinOneInvoice', 'SeparateChargesWithinOneInvoice'),
        );
        return dropdown;

      case `LimitMappingToTheSpecificDocumentsOfTheSameBillingPeriodEnum`:
        dropdown.push(
          new Dropdown('No', 'No'),
          new Dropdown('All', 'All'),
          new Dropdown('Maptoinvoicesexcludepayments2', 'Maptoinvoicesexcludepayments2'),
        );
        return dropdown;

      case `HttpCallEnum`:
        dropdown.push(
          new Dropdown('Post', 'Post'),
          new Dropdown('Get', 'Get'),
          new Dropdown('Delete', 'Delete'),
          new Dropdown('Put', 'Put'),
          new Dropdown('Patch', 'Patch'),
        );
        return dropdown;

      case `TypeOfKeywordEnum`:
        dropdown.push(
          new Dropdown('String', 'String'),
          new Dropdown('RegEx', 'RegEx'),
        );
        return dropdown;


      case `InvoiceDeliveryOptionEnum`:
        dropdown.push(
          new Dropdown('SystemDefault', 'SystemDefault'),
          new Dropdown('DonOtSend', 'DonOtSend'),
          new Dropdown('Attachment', 'Attachment'),
          new Dropdown('Link', 'Link'),
          new Dropdown('AttachmentAndLink', 'AttachmentAndLink'),
          new Dropdown('SepAraTeemAils', 'SepAraTeemAils'),
        );
        return dropdown;

      case `ShortCodeTypeEnum`:
        dropdown.push(
          new Dropdown('All', 'All'),
          new Dropdown('White_list', 'White_list'),
          new Dropdown('Black_list', 'Black_list'),
        );
        return dropdown;

      case `RuleCountStatsClearPolicyEnum`:
        dropdown.push(
          new Dropdown('Daily', 'Daily'),
          new Dropdown('Weekly', 'Weekly'),
          new Dropdown('Monthly', 'Monthly'),
          new Dropdown('Monthly', 'Monthly'),
        );
        return dropdown;

      case `InOutTaxSchemeEnum`:
        dropdown.push(
          new Dropdown('Tax_included', 'Tax_included'),
          new Dropdown('Docuemnt_only_tax_inclution', 'Docuemnt_only_tax_inclution'),
        );
        return dropdown;


      case `SendRateChangeNotificationsAutomaticallyEnum`:
        dropdown.push(
          new Dropdown('DonOtSend', 'DonOtSend'),
          new Dropdown('SendPartialPriceList', 'SendPartialPriceList'),
          new Dropdown('SendFullPriceList', 'SendFullPriceList'),
        );
        return dropdown;

      case `RateInheritanceModeEnum`:
        dropdown.push(
          new Dropdown('SystemDefaultFromRates', 'SystemDefaultFromRates'),
          new Dropdown('LongestMatchAtChild', 'LongestMatchAtChild'),
          new Dropdown('GlobalLongestMatch', 'GlobalLongestMatch'),
        );
        return dropdown;

      case `SMSBillingOptionEnum`:
        dropdown.push(
          new Dropdown('BillBySubmittedMessagesWithTheseNtStatusAreBilledTheDefaultValue', 'BillBySubmittedMessagesWithTheseNtStatusAreBilledTheDefaultValue'),
          new Dropdown('BillByDeliveredMessagesWithThedEliVerEdsTatuSareBilled', 'BillByDeliveredMessagesWithThedEliVerEdsTatuSareBilled'),
          new Dropdown('BillByAttemptAllMessagesEndAttemptsAreBilled', 'BillByAttemptAllMessagesEndAttemptsAreBilled'),
          new Dropdown('BillByrePortedMessagesWithAnyDlrAreBilledIrrespectiveOftHedeLiveryStatus', 'BillByrePortedMessagesWithAnyDlrAreBilledIrrespectiveOftHedeLiveryStatus'),
        );
        return dropdown;

      case `EffectiveFromDateForSameEnum`:
        dropdown.push(
          new Dropdown('Real', 'Real'),
          new Dropdown('ExportDate', 'ExportDate'),
        );
        return dropdown;


      case `CarrierTypeEnum`:
        dropdown.push(
          new Dropdown('Individual', 'Individual'),
          new Dropdown('Business', 'Business'),
        );
        return dropdown;


      case `EditMessageLimitsPeriodEnum`:
        dropdown.push(
          new Dropdown('Day', 'Day'),
          new Dropdown('Week', 'Week'),
          new Dropdown('Month', 'Month'),
          new Dropdown('Year', 'Year'),
        );
        return dropdown;


      case `EditMessageLimitsOptionEnum`:
        dropdown.push(
          new Dropdown('Successful', 'Successful'),
          new Dropdown('Attempts', 'Attempts'),
          new Dropdown('Delivered', 'Delivered'),
        );
        return dropdown;


      case `PaymentsDirectionEnum`:
        dropdown.push(
          new Dropdown('Inbound_', 'Inbound_'),
          new Dropdown('Outbound_', 'Outbound_'),
        );
        return dropdown;


      case `StatusPaymentsEnum`:
        dropdown.push(
          new Dropdown('Delimited_', 'Delimited_'),
          new Dropdown('Json_', 'Json_'),
        );
        return dropdown;

      default:
        this.logger.addWarning(`Cannot Find Enum ${fieldDatatype}`,false)
        return [];
    }
    return [];
  }

  public getEnum(fieldDatatype: string): Dropdown[] {
    var exportItems: Dropdown[] = [];
    try {

      var foundedItem: any;
      for (let index = 0; index < this.enumsList.length; index++) {

        const element = this.enumsList[index];

        if (element.friendlyName == fieldDatatype) {
          foundedItem=element;
          break;
        }
      }

      if (foundedItem == null) {
        return exportItems;
      }

      for (let index = 0; index < foundedItem.fields.length; index++) {
        const element = foundedItem.fields[index];
        exportItems.push(new Dropdown(element.friendlyName, element.label));
      }
    } catch (error) {
      console.log(error);
    }
    return exportItems;
  }
}
