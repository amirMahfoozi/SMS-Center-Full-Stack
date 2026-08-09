from __future__ import annotations

from typing import Any, Dict, List


def field(
    name: str,
    datatype: str = 'String',
    label: str | None = None,
    private: bool = False,
    mandatory: bool = False,
    default: Any = None,
    no_editable: bool = False,
    validations: str | None = None,
) -> Dict[str, Any]:
    return {
        'id': None,
        'ownerId': None,
        'resellerId': None,
        'lastUpdatedBy': None,
        'dateUpdated': None,
        'dateAdded': None,
        'friendlyName': name,
        'fieldName': name,
        'fieldDatatype': datatype,
        'label': label or name.replace('_', ' ').replace('-', ' ').title(),
        'hint': None,
        'defValue': default,
        'fieldDataRef': datatype,
        'pattern': None,
        'haspAttern': bool(validations),
        'ismAndaTory': mandatory,
        'isPrivate': private,
        'isPassword': name.lower() in {'password', 'passwordhash'},
        'noEditable': no_editable,
        'validationType': None,
        'validations': validations,
    }


DEFAULT_SETTINGS = [
    {'name': 'add', 'value': 'true'},
    {'name': 'edit', 'value': 'true'},
    {'name': 'delete', 'value': 'true'},
    {'name': 'search', 'value': 'true'},
    {'name': 'export', 'value': 'true'},
    {'name': 'import', 'value': 'true'},
    {'name': 'views', 'value': 'true'},
]

READ_ONLY_SETTINGS = [
    {'name': 'add', 'value': 'false'},
    {'name': 'edit', 'value': 'false'},
    {'name': 'delete', 'value': 'false'},
    {'name': 'search', 'value': 'true'},
    {'name': 'export', 'value': 'true'},
    {'name': 'import', 'value': 'false'},
    {'name': 'views', 'value': 'true'},
]


def definition(name: str, fields: List[Dict[str, Any]], *, friendly_name: str | None = None, read_only: bool = False) -> Dict[str, Any]:
    # Important for this Angular frontend: the table component maps
    # Object.keys(record) by index against Entitydefin.fields.  Private/system
    # fields therefore come first, and the backend returns JSON in this order.
    base_fields = [
        field('id', private=True, no_editable=True),
        field('ownerId', 'Userent.id', private=True),
        field('lastUpdatedBy', private=True),
        field('dateAdded', 'LocalDateTime', private=True),
        field('dateUpdated', 'LocalDateTime', private=True),
    ]
    return {
        'id': f'def_{name}',
        'name': name,
        'endpoint': f'/{name}',
        'friendlyName': friendly_name or name,
        'fields': base_fields + fields,
        'setting': READ_ONLY_SETTINGS if read_only else DEFAULT_SETTINGS,
    }


ENTITY_DEFINITIONS = [
    # Administration
    definition('Userent', [
        field('firstName', label='First Name'),
        field('lastName', label='Last Name'),
        field('email', label='Email', mandatory=True),
        field('userName', label='Username'),
        field('password', label='Password'),
        field('roleIds', 'ArrayListu003cRolestore.idu003e', label='Roles'),
        field('active', 'Boolean', label='Active', default=True),
    ], friendly_name='User'),
    definition('Rolestore', [
        field('name', mandatory=True),
        field('description'),
        field('privilegeIds', 'ArrayListu003cPrivilegestore.idu003e'),
        field('active', 'Boolean', default=True),
    ], friendly_name='Role'),
    definition('Privilegestore', [field('name', mandatory=True), field('description'), field('active', 'Boolean', default=True)], friendly_name='Privilege'),
    definition('MenuModel', [
        field('name'), field('viewName'), field('icon'), field('urlfield'), field('parentId'), field('roleName', 'ArrayListu003cRolestore.idu003e'), field('color')
    ], friendly_name='Menu Model'),
    definition('ShortCut', [
        field('title', mandatory=True),
        field('shortDescription'),
        field('iconField'),
        field('urlfield', mandatory=True),
        field('orderField', 'Integer'),
        field('status'),
    ], friendly_name='Shortcut'),
    definition('Accountent', [
        field('name', mandatory=True),
        field('ownerUserId', 'Userent.id'),
        field('accountType'),
        field('creditLimit', 'Double'),
        field('currencyId', 'CurrencyUnit.id'),
        field('status'),
        field('description'),
    ], friendly_name='Account'),
    definition('AccountManagerMapping', [field('accountId', 'Accountent.id', mandatory=True), field('managerId', 'Userent.id', mandatory=True), field('status')]),
    definition('Carrier', [
        field('name', mandatory=True),
        field('company'),
        field('countryId', 'Country.id'),
        field('mccMnc'),
        field('status'),
        field('description'),
    ]),
    definition('Product', [
        field('name', mandatory=True),
        field('type'),
        field('direction'),
        field('unitId', 'Units.id'),
        field('status'),
        field('description'),
    ]),
    definition('ProductType', [field('name', mandatory=True), field('code'), field('description')]),
    definition('Agreement', [
        field('name', mandatory=True),
        field('accountId', 'Accountent.id'),
        field('carrierId', 'Carrier.id'),
        field('productId', 'Product.id'),
        field('startDate', 'LocalDateTime'),
        field('endDate', 'LocalDateTime'),
        field('status'),
        field('description'),
    ]),
    definition('ContractCompany', [field('name', mandatory=True), field('email'), field('phone'), field('address'), field('status')], friendly_name='Contract Company'),
    definition('Country', [field('name', mandatory=True), field('isoCode'), field('dialCode'), field('region')]),
    definition('Region', [field('name', mandatory=True), field('countryId', 'Country.id'), field('description')]),
    definition('CurrencyUnit', [field('code', mandatory=True), field('name'), field('symbol'), field('precision', 'Integer')], friendly_name='Currency'),
    definition('Units', [field('name', mandatory=True), field('code'), field('description')], friendly_name='Unit'),

    # Messaging
    definition('Contact', [field('firstName'), field('lastName'), field('mobileNumber', mandatory=True), field('email'), field('groupId', 'ContactGroup.id'), field('status')]),
    definition('ContactGroup', [field('name', mandatory=True), field('description'), field('contactCount', 'Integer'), field('status')], friendly_name='Contact Group'),
    definition('SmsCampaign', [
        field('name', mandatory=True),
        field('shortCodeId', 'ShortCode.id'),
        field('productId', 'Product.id'),
        field('contactGroupId', 'ContactGroup.id'),
        field('templateId', 'TextTemplate.id'),
        field('scheduledAt', 'LocalDateTime'),
        field('status'),
        field('description'),
    ], friendly_name='SMS Campaign'),
    definition('SmsReq', [field('sender'), field('recipient'), field('message'), field('status'), field('attempts', 'Integer'), field('createdAt', 'LocalDateTime')], friendly_name='SMS Log', read_only=True),
    definition('Sms', [field('sender'), field('recipient'), field('message'), field('status'), field('createdAt', 'LocalDateTime')], friendly_name='Outbox'),
    definition('ShortCode', [field('code', mandatory=True), field('accountId', 'Accountent.id'), field('carrierId', 'Carrier.id'), field('status'), field('description')], friendly_name='Short Code'),
    definition('SmsChannel', [field('name', mandatory=True), field('protocol'), field('host'), field('port', 'Integer'), field('carrierId', 'Carrier.id'), field('status')], friendly_name='SMS Channel'),
    definition('SmsPoi', [field('name', mandatory=True), field('ip'), field('port', 'Integer'), field('channelIds', 'ArrayListu003cSmsChannel.idu003e'), field('status')], friendly_name='SMS POI'),
    definition('SmsPackEntity', [field('name', mandatory=True), field('messageCount', 'Integer'), field('price', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('status')], friendly_name='SMS Pack'),
    definition('SmsPackUserSubscription', [field('accountId', 'Accountent.id'), field('packId'), field('startDate', 'LocalDateTime'), field('expiryDate', 'LocalDateTime'), field('status')], friendly_name='SMS Pack Subscription'),
    definition('Tagent', [field('name', mandatory=True), field('color'), field('description'), field('ownerEmail')], friendly_name='Tag'),
    definition('TextTemplate', [field('name', mandatory=True), field('content', 'ArrayListu003cStringu003e'), field('language'), field('status')], friendly_name='Text Template'),
    definition('ReplyTemplate', [field('name', mandatory=True), field('keyword'), field('replyText', 'ArrayListu003cStringu003e'), field('status')], friendly_name='Reply Template'),
    definition('TemplateEmail', [field('name', mandatory=True), field('subject'), field('body', 'ArrayListu003cStringu003e'), field('status')], friendly_name='Email Template'),

    # Routing & Rates
    definition('RouteContext', [field('name', mandatory=True), field('countryId', 'Country.id'), field('productId', 'Product.id'), field('priority', 'Integer'), field('description')], friendly_name='Route Context'),
    definition('RoutingRules', [field('name', mandatory=True), field('routeContextId', 'RouteContext.id'), field('carrierIds', 'ArrayListu003cCarrier.idu003e'), field('priority', 'Integer'), field('status')], friendly_name='Routing Rules'),
    definition('FormulaRoutingFormulaTemplate', [field('name', mandatory=True), field('formula'), field('description'), field('enabled', 'Boolean', default=True)], friendly_name='Routing Feature'),
    definition('RoutingFeatures', [field('name', mandatory=True), field('enabled', 'Boolean'), field('description')], friendly_name='Routing Features'),
    definition('RateCompilation', [field('name', mandatory=True), field('rateSheetId', 'RateSheetParsing.id'), field('effectiveFrom', 'LocalDateTime'), field('status'), field('description')], friendly_name='Rate Compilation'),
    definition('AutoRateImport', [field('name', mandatory=True), field('sourceMailboxId', 'IncommingEmailAccounts.id'), field('schedule'), field('enabled', 'Boolean', default=True), field('status')], friendly_name='Auto Rate Compilation'),
    definition('EmailRule', [field('name', mandatory=True), field('mailFromMask'), field('subjectMask'), field('enabled', 'Boolean', default=True), field('description')], friendly_name='Email Rule'),
    definition('AutoImpRule', [field('name', mandatory=True), field('resource'), field('fileMask'), field('enabled', 'Boolean', default=True), field('description')], friendly_name='Auto Import Rule'),
    definition('RateSheetParsing', [field('name', mandatory=True), field('fileName'), field('carrierId', 'Carrier.id'), field('status'), field('description')], friendly_name='Rate Sheet Parsing'),
    definition('SmsRatesSettings', [field('name', mandatory=True), field('countryId', 'Country.id'), field('carrierId', 'Carrier.id'), field('price', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('status')], friendly_name='SMS Rates Settings'),
    definition('MessageLimits', [field('name', mandatory=True), field('maxPerMinute', 'Integer'), field('maxPerDay', 'Integer'), field('accountId', 'Accountent.id'), field('status')], friendly_name='Message Limits'),
    definition('SmsTranslationRule', [field('name', mandatory=True), field('sourcePattern'), field('targetValue'), field('priority', 'Integer'), field('enabled', 'Boolean', default=True)], friendly_name='Translation Rule'),
    definition('IncomingBillingParameters', [field('name', mandatory=True), field('accountId', 'Accountent.id'), field('unitPrice', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('status')], friendly_name='Incoming Billing Parameters'),
    definition('HttpTransmitterConfig', [field('name', mandatory=True), field('endpointUrl'), field('method'), field('timeoutSeconds', 'Integer'), field('enabled', 'Boolean', default=True)], friendly_name='HTTP Transmitter Config'),
    definition('NumberSegment', [field('name', mandatory=True), field('prefix'), field('countryId', 'Country.id'), field('description')], friendly_name='Number Segment'),
    definition('SmsVolumeBasedDeals', [field('name', mandatory=True), field('accountId', 'Accountent.id'), field('minVolume', 'Integer'), field('discountPercent', 'Double'), field('status')], friendly_name='Volume Based Deals'),

    # Finance
    definition('Invoice', [field('invoiceNumber', mandatory=True), field('accountId', 'Accountent.id'), field('amount', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('dueDate', 'LocalDateTime'), field('status')]),
    definition('InvoicesExtention', [field('invoiceId', 'Invoice.id'), field('name'), field('value'), field('description')], friendly_name='Invoice Extension'),
    definition('InvoiceMapping', [field('invoiceId', 'Invoice.id'), field('externalReference'), field('systemName'), field('status')], friendly_name='Invoice Mapping'),
    definition('Payments', [field('reference', mandatory=True), field('invoiceId', 'Invoice.id'), field('accountId', 'Accountent.id'), field('amount', 'Double'), field('paidAt', 'LocalDateTime'), field('status')], friendly_name='Payment'),
    definition('PaymentMapping', [field('paymentId', 'Payments.id'), field('externalReference'), field('bankAccountId', 'BankAccounts.id'), field('status')], friendly_name='Payment Mapping'),
    definition('Charges', [field('name', mandatory=True), field('accountId', 'Accountent.id'), field('amount', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('type'), field('status')], friendly_name='Charge'),
    definition('ChargeDetail', [field('chargeId'), field('description'), field('amount', 'Double'), field('quantity', 'Integer'), field('status')], friendly_name='Charge Detail'),
    definition('RecurringFee', [field('name', mandatory=True), field('accountId', 'Accountent.id'), field('amount', 'Double'), field('period'), field('status')], friendly_name='Recurring Fee'),
    definition('RecurringFees', [field('name', mandatory=True), field('accountId', 'Accountent.id'), field('amount', 'Double'), field('period'), field('status')], friendly_name='Recurring Fees'),
    definition('BankAccounts', [field('name', mandatory=True), field('bankName'), field('iban'), field('currencyId', 'CurrencyUnit.id'), field('status')], friendly_name='Bank Accounts'),
    definition('FinancialSettings', [field('name', mandatory=True), field('value'), field('description'), field('active', 'Boolean', default=True)], friendly_name='Financial Settings'),

    # Email, notification, system
    definition('Notifications', [field('title', mandatory=True), field('shortDescription'), field('type'), field('severity'), field('source'), field('link'), field('priority', 'Integer'), field('seen', 'Boolean', default=False), field('archived', 'Boolean', default=False)], friendly_name='Notifications'),
    definition('ServiceNotifications', [field('title', mandatory=True), field('subject'), field('body', 'ArrayListu003cStringu003e'), field('scheduledAt', 'LocalDateTime'), field('status')], friendly_name='Service Notifications'),
    definition('RateNotificationPeriod', [field('name', mandatory=True), field('daysBefore', 'Integer'), field('enabled', 'Boolean', default=True), field('description')], friendly_name='Rate Notification Period'),
    definition('IncommingEmailAccounts', [field('name', mandatory=True), field('email'), field('host'), field('port', 'Integer'), field('enabled', 'Boolean', default=True)], friendly_name='Incoming Email Accounts'),
    definition('OutgoingEmailAccounts', [field('name', mandatory=True), field('email'), field('smtpHost'), field('smtpPort', 'Integer'), field('enabled', 'Boolean', default=True)], friendly_name='Outgoing Email Accounts'),
    definition('PartnerPortalSettings', [field('name', mandatory=True), field('value'), field('description'), field('active', 'Boolean', default=True)], friendly_name='Partner Portal Settings'),
    definition('SystemSetting', [field('name', mandatory=True), field('value'), field('description'), field('active', 'Boolean', default=True)], friendly_name='System Setting'),
    definition('SystemJobs', [field('name', mandatory=True), field('status'), field('lastRunAt', 'LocalDateTime'), field('description')], friendly_name='System Jobs'),
    definition('LegalInfo', [field('name', mandatory=True), field('version'), field('content', 'ArrayListu003cStringu003e'), field('active', 'Boolean', default=True)], friendly_name='Legal Info'),
    definition('TraceAnalyzer', [field('traceId', mandatory=True), field('messageId'), field('status'), field('latencyMs', 'Integer'), field('details')], friendly_name='Trace Analyzer', read_only=True),
    definition('SmsTestSystem', [field('name', mandatory=True), field('targetEndpoint'), field('lastResult'), field('enabled', 'Boolean', default=True)], friendly_name='Test System'),

    # Reports / analytics mock data
    definition('Edr', [field('messageId'), field('sender'), field('recipient'), field('status'), field('createdAt', 'LocalDateTime'), field('cost', 'Double')], friendly_name='EDR', read_only=True),
    definition('Cartable', [field('title', mandatory=True), field('module'), field('workflowType'), field('priority'), field('status'), field('assignedTo', 'Userent.id'), field('source'), field('description'), field('dueAt', 'LocalDateTime'), field('amount', 'Double'), field('currencyId', 'CurrencyUnit.id'), field('relatedResource'), field('relatedId'), field('actionLabel'), field('createdAt', 'LocalDateTime')], friendly_name='Cartable'),
    definition('SmsDashboard', [field('title'), field('chartType'), field('columnName'), field('tableName'), field('period'), field('name'), field('orderNum', 'Integer'), field('ownerId', 'Userent.id')], friendly_name='SMS Dashboard'),
    definition('ReportChart', [field('metric'), field('period'), field('value', 'Double'), field('description')], friendly_name='Report Chart', read_only=True),
    definition('Margin', [field('period'), field('revenue', 'Double'), field('cost', 'Double'), field('margin', 'Double')], friendly_name='Margin', read_only=True),
    definition('DeliveryDelay', [field('period'), field('averageDelaySeconds', 'Double'), field('p95DelaySeconds', 'Double'), field('status')], friendly_name='Delivery Delay', read_only=True),
]
