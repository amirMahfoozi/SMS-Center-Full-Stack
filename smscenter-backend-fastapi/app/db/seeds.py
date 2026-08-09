from __future__ import annotations

import json
from typing import Any, Dict, Iterable

from app.core.security import hash_password
from app.db.connection import db_session
from app.seeds.entity_definitions import ENTITY_DEFINITIONS
from app.seeds.menu import MENU_MODEL
from app.utils.time import utc_now_iso


def _insert_resource(resource: str, item: Dict[str, Any]) -> None:
    """Insert or refresh seed rows without touching user-created rows.

    The seed ids are stable.  Replacing those stable ids is useful during the
    project because when we polish metadata/seed fields, the visible seed
    rows are corrected automatically on restart.  User-created rows use random
    ids and are not affected.
    """
    now = utc_now_iso()
    item.setdefault('createdAt', now)
    item.setdefault('updatedAt', now)
    item.setdefault('dateAdded', item.get('createdAt', now))
    item.setdefault('dateUpdated', item.get('updatedAt', now))
    item.setdefault('ownerId', 'admin@example.com')
    item.setdefault('lastUpdatedBy', 'admin@example.com')
    item.setdefault('friendlyName', item.get('name') or item.get('title') or item.get('invoiceNumber') or item.get('reference') or item.get('id'))
    with db_session() as conn:
        conn.execute(
            """
            INSERT OR REPLACE INTO resource_records (resource, id, data, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?)
            """,
            (resource, item['id'], json.dumps(item, ensure_ascii=False), item['createdAt'], item['updatedAt']),
        )


def _insert_many(resource: str, items: Iterable[Dict[str, Any]]) -> None:
    for item in items:
        _insert_resource(resource, dict(item))


def seed_database() -> None:
    now = utc_now_iso()

    with db_session() as conn:
        existing = conn.execute("SELECT COUNT(*) AS count FROM users").fetchone()['count']
        if existing == 0:
            conn.execute(
                """
                INSERT INTO users (id, firstName, lastName, email, userName, passwordHash, roleIds, active, createdAt, updatedAt)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    'u_admin',
                    'Admin',
                    'User',
                    'admin@example.com',
                    'admin@example.com',
                    hash_password('admin1234'),
                    json.dumps(['ADMIN_Rolestore']),
                    1,
                    now,
                    now,
                ),
            )

        # Users for role-based menu validation.  INSERT OR IGNORE
        # keeps student-created users intact while guaranteeing predictable
        # accounts for the final QA flow.
        seed_role_users = [
            ('u_operator', 'Operations', 'User', 'operator@example.com', 'operator@example.com', 'operator1234', ['OPERATOR_Rolestore']),
            ('u_partner', 'Partner', 'Viewer', 'partner@example.com', 'partner@example.com', 'partner1234', ['PARTNER_Rolestore']),
        ]
        for user_id, first_name, last_name, email, username, password, roles in seed_role_users:
            conn.execute(
                """
                INSERT OR IGNORE INTO users (id, firstName, lastName, email, userName, passwordHash, roleIds, active, createdAt, updatedAt)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    user_id,
                    first_name,
                    last_name,
                    email,
                    username,
                    hash_password(password),
                    json.dumps(roles),
                    1,
                    now,
                    now,
                ),
            )

        for item in MENU_MODEL:
            conn.execute(
                "INSERT OR REPLACE INTO menu_model (id, data) VALUES (?, ?)",
                (item['id'], json.dumps(item, ensure_ascii=False)),
            )

        for definition in ENTITY_DEFINITIONS:
            conn.execute(
                "INSERT OR REPLACE INTO entity_definitions (name, data) VALUES (?, ?)",
                (definition['name'], json.dumps(definition, ensure_ascii=False)),
            )

        stale_seed_rows = [
            ('Carrier', 'car_demo'),
            ('SmsChannel', 'chan_http_demo'),
            ('SmsPoi', 'poi_backup_01'),
            ('RoutingRules', 'route_global_backup'),
            ('RateSheetParsing', 'rate_sheet_demo_intl'),
            ('RateCompilation', 'rate_comp_global_draft'),
            ('HttpTransmitterConfig', 'http_demo_gateway'),
        ]
        for resource_name, record_id in stale_seed_rows:
            conn.execute(
                "DELETE FROM resource_records WHERE resource = ? AND id = ?",
                (resource_name, record_id),
            )

    # Administration / master data
    _insert_many('Rolestore', [
        {'id': 'ADMIN_Rolestore', 'name': 'Administrator', 'description': 'Full system access', 'privilegeIds': ['PRIV_VIEW', 'PRIV_CREATE', 'PRIV_EDIT', 'PRIV_DELETE'], 'active': True},
        {'id': 'OPERATOR_Rolestore', 'name': 'Operator', 'description': 'Daily operations user', 'privilegeIds': ['PRIV_VIEW', 'PRIV_CREATE', 'PRIV_EDIT'], 'active': True},
        {'id': 'PARTNER_Rolestore', 'name': 'Partner', 'description': 'Limited partner portal access', 'privilegeIds': ['PRIV_VIEW'], 'active': True},
    ])
    _insert_many('Privilegestore', [
        {'id': 'PRIV_VIEW', 'name': 'View', 'description': 'Can view records', 'active': True},
        {'id': 'PRIV_CREATE', 'name': 'Create', 'description': 'Can create records', 'active': True},
        {'id': 'PRIV_EDIT', 'name': 'Edit', 'description': 'Can edit records', 'active': True},
        {'id': 'PRIV_DELETE', 'name': 'Delete', 'description': 'Can delete records', 'active': True},
    ])
    _insert_many('Country', [
        {'id': 'country_ir', 'name': 'Iran', 'isoCode': 'IR', 'dialCode': '+98', 'region': 'Middle East'},
        {'id': 'country_tr', 'name': 'Turkey', 'isoCode': 'TR', 'dialCode': '+90', 'region': 'Middle East'},
        {'id': 'country_ae', 'name': 'United Arab Emirates', 'isoCode': 'AE', 'dialCode': '+971', 'region': 'Middle East'},
    ])
    _insert_many('CurrencyUnit', [
        {'id': 'cur_usd', 'code': 'USD', 'name': 'US Dollar', 'symbol': '$', 'precision': 2},
        {'id': 'cur_eur', 'code': 'EUR', 'name': 'Euro', 'symbol': '€', 'precision': 2},
        {'id': 'cur_irr', 'code': 'IRR', 'name': 'Iranian Rial', 'symbol': 'IRR', 'precision': 0},
    ])
    _insert_many('Units', [
        {'id': 'unit_sms', 'name': 'SMS Message', 'code': 'SMS', 'description': 'One submitted SMS message'},
        {'id': 'unit_segment', 'name': 'SMS Segment', 'code': 'SEG', 'description': 'Billing unit for multipart SMS'},
    ])
    _insert_many('Region', [
        {'id': 'region_ir_tehran', 'name': 'Tehran', 'countryId': 'country_ir', 'description': 'Iran domestic routing region'},
        {'id': 'region_gcc', 'name': 'GCC', 'countryId': 'country_ae', 'description': 'Gulf region traffic'},
    ])
    _insert_many('ContractCompany', [
        {'id': 'cc_pendar', 'name': 'Pendarpajouh Co.', 'email': 'ops@pendarpajouh.example', 'phone': '+982100000000', 'address': 'Tehran', 'status': 'Active'},
        {'id': 'cc_orion', 'name': 'Orion Digital', 'email': 'contracts@orion.example', 'phone': '+971500000000', 'address': 'Dubai', 'status': 'Active'},
    ])
    _insert_many('Accountent', [
        {'id': 'acc_alpha', 'name': 'Alpha Telecom Account', 'ownerUserId': 'u_admin', 'accountType': 'Enterprise', 'creditLimit': 50000, 'currencyId': 'cur_usd', 'status': 'Active', 'description': 'Primary enterprise account'},
        {'id': 'acc_orion', 'name': 'Orion Messaging Account', 'ownerUserId': 'u_admin', 'accountType': 'Wholesale', 'creditLimit': 30000, 'currencyId': 'cur_usd', 'status': 'Active', 'description': 'Wholesale messaging customer'},
        {'id': 'acc_nova', 'name': 'Nova Partner Account', 'ownerUserId': 'u_admin', 'accountType': 'Partner', 'creditLimit': 15000, 'currencyId': 'cur_eur', 'status': 'Pending', 'description': 'Partner account waiting for review'},
    ])
    _insert_many('AccountManagerMapping', [
        {'id': 'amm_alpha_admin', 'accountId': 'acc_alpha', 'managerId': 'u_admin', 'status': 'Primary'},
        {'id': 'amm_orion_admin', 'accountId': 'acc_orion', 'managerId': 'u_admin', 'status': 'Backup'},
    ])
    _insert_many('Carrier', [
        {'id': 'car_mci', 'name': 'MCI Gateway', 'company': 'MCI', 'countryId': 'country_ir', 'mccMnc': '43211', 'status': 'Active', 'description': 'Primary Iran route'},
        {'id': 'car_mtn', 'name': 'MTN Gateway', 'company': 'MTN Irancell', 'countryId': 'country_ir', 'mccMnc': '43235', 'status': 'Active', 'description': 'Secondary Iran route'},
        {'id': 'car_global', 'name': 'Global Connect Carrier', 'company': 'GlobalConnect', 'countryId': 'country_ae', 'mccMnc': '42402', 'status': 'Testing', 'description': 'International backup carrier'},
    ])
    _insert_many('ProductType', [
        {'id': 'ptype_a2p', 'name': 'A2P', 'code': 'A2P', 'description': 'Application to person traffic'},
        {'id': 'ptype_otp', 'name': 'OTP', 'code': 'OTP', 'description': 'One-time-password traffic'},
    ])
    _insert_many('Product', [
        {'id': 'prod_a2p', 'name': 'A2P Messaging', 'type': 'A2P', 'direction': 'Outbound', 'unitId': 'unit_sms', 'status': 'Active', 'description': 'Application-to-person messaging product'},
        {'id': 'prod_otp', 'name': 'OTP Service', 'type': 'OTP', 'direction': 'Outbound', 'unitId': 'unit_sms', 'status': 'Active', 'description': 'One-time password use case'},
        {'id': 'prod_inbound', 'name': 'Inbound SMS', 'type': 'MO', 'direction': 'Inbound', 'unitId': 'unit_sms', 'status': 'Active', 'description': 'Incoming message processing'},
    ])
    _insert_many('Agreement', [
        {'id': 'agr_alpha_a2p', 'name': 'Alpha A2P Agreement', 'accountId': 'acc_alpha', 'carrierId': 'car_mci', 'productId': 'prod_a2p', 'startDate': '2026/01/01 - 00:00', 'endDate': '2026/12/31 - 23:59', 'status': 'Active', 'description': 'Commercial agreement'},
        {'id': 'agr_orion_otp', 'name': 'Orion OTP Agreement', 'accountId': 'acc_orion', 'carrierId': 'car_mtn', 'productId': 'prod_otp', 'startDate': '2026/02/01 - 00:00', 'endDate': '2026/12/31 - 23:59', 'status': 'Draft', 'description': 'Draft OTP agreement'},
    ])

    # Messaging and campaign seed data
    _insert_many('ContactGroup', [
        {'id': 'cg_vip', 'name': 'VIP Customers', 'description': 'VIP campaign audience', 'contactCount': 2, 'status': 'Active'},
        {'id': 'cg_test', 'name': 'Internal Test Group', 'description': 'Internal QA numbers', 'contactCount': 2, 'status': 'Active'},
    ])
    _insert_many('Contact', [
        {'id': 'contact_001', 'firstName': 'Sara', 'lastName': 'Ahmadi', 'mobileNumber': '+989120000001', 'email': 'sara@example.com', 'groupId': 'cg_vip', 'status': 'Active'},
        {'id': 'contact_002', 'firstName': 'Ali', 'lastName': 'Karimi', 'mobileNumber': '+989120000002', 'email': 'ali@example.com', 'groupId': 'cg_test', 'status': 'Active'},
    ])
    _insert_many('ShortCode', [
        {'id': 'sc_1000', 'code': '1000', 'accountId': 'acc_alpha', 'carrierId': 'car_mci', 'status': 'Active', 'description': 'Default short code'},
        {'id': 'sc_2000', 'code': '2000', 'accountId': 'acc_orion', 'carrierId': 'car_mtn', 'status': 'Pending', 'description': 'OTP service short code'},
    ])
    _insert_many('SmsChannel', [
        {'id': 'chan_smpp_mci', 'name': 'SMPP MCI Primary', 'protocol': 'SMPP', 'host': 'smpp-mci.smscenter.local', 'port': 2775, 'carrierId': 'car_mci', 'status': 'Active'},
        {'id': 'chan_http_global', 'name': 'HTTP Global Gateway', 'protocol': 'HTTP', 'host': 'https://gateway.smscenter.local/api', 'port': 443, 'carrierId': 'car_global', 'status': 'Testing'},
    ])
    _insert_many('SmsPoi', [
        {'id': 'poi_tehran_01', 'name': 'Tehran POI 01', 'ip': '10.10.1.10', 'port': 2775, 'channelIds': ['chan_smpp_mci'], 'status': 'Online'},
        {'id': 'poi_backup_01', 'name': 'Backup POI', 'ip': '10.10.2.10', 'port': 2775, 'channelIds': ['chan_http_global'], 'status': 'Standby'},
    ])
    _insert_many('SmsPackEntity', [
        {'id': 'pack_10k', 'name': '10K SMS Pack', 'messageCount': 10000, 'price': 210, 'currencyId': 'cur_usd', 'status': 'Active'},
        {'id': 'pack_50k', 'name': '50K SMS Pack', 'messageCount': 50000, 'price': 950, 'currencyId': 'cur_usd', 'status': 'Active'},
    ])
    _insert_many('SmsPackUserSubscription', [
        {'id': 'sub_alpha_10k', 'accountId': 'acc_alpha', 'packId': 'pack_10k', 'startDate': '2026/05/01 - 00:00', 'expiryDate': '2026/06/01 - 00:00', 'status': 'Active'},
        {'id': 'sub_orion_50k', 'accountId': 'acc_orion', 'packId': 'pack_50k', 'startDate': '2026/05/01 - 00:00', 'expiryDate': '2026/06/01 - 00:00', 'status': 'Active'},
    ])
    _insert_many('TextTemplate', [
        {'id': 'txt_otp', 'name': 'OTP Verification', 'content': 'Your verification code is {{code}}', 'language': 'EN', 'status': 'Active'},
        {'id': 'txt_campaign', 'name': 'Campaign Greeting', 'content': 'Hello {{name}}, your account update is available.', 'language': 'EN', 'status': 'Draft'},
    ])
    _insert_many('ReplyTemplate', [
        {'id': 'reply_stop', 'name': 'STOP Reply', 'keyword': 'STOP', 'replyText': 'You have been unsubscribed.', 'status': 'Active'},
        {'id': 'reply_help', 'name': 'HELP Reply', 'keyword': 'HELP', 'replyText': 'Support will contact you soon.', 'status': 'Active'},
    ])
    _insert_many('TemplateEmail', [
        {'id': 'email_rate_update', 'name': 'Rate Update Notice', 'subject': 'New rate sheet uploaded', 'body': 'A new rate sheet is ready for review.', 'status': 'Active'},
        {'id': 'email_invoice', 'name': 'Invoice Reminder', 'subject': 'Invoice payment reminder', 'body': 'Please review the attached invoice.', 'status': 'Active'},
    ])
    _insert_many('Tagent', [
        {'id': 'tag_otp', 'name': 'OTP', 'color': '#696cff', 'description': 'OTP traffic label', 'ownerEmail': 'admin@example.com'},
        {'id': 'tag_campaign', 'name': 'Campaign', 'color': '#ffab00', 'description': 'Campaign traffic label', 'ownerEmail': 'admin@example.com'},
    ])
    _insert_many('SmsCampaign', [
        {'id': 'camp_otp_may', 'name': 'May OTP Campaign', 'shortCodeId': 'sc_2000', 'productId': 'prod_otp', 'contactGroupId': 'cg_test', 'templateId': 'txt_otp', 'scheduledAt': '2026/05/24 - 10:00', 'status': 'Scheduled', 'description': 'OTP campaign'},
        {'id': 'camp_vip_offer', 'name': 'VIP Offer Campaign', 'shortCodeId': 'sc_1000', 'productId': 'prod_a2p', 'contactGroupId': 'cg_vip', 'templateId': 'txt_campaign', 'scheduledAt': '2026/05/25 - 11:30', 'status': 'Draft', 'description': 'Campaign sample'},
    ])
    _insert_many('SmsReq', [
        {'id': 'sms_001', 'sender': '1000', 'recipient': '+989120000001', 'message': 'Delivery status update', 'status': 'Delivered', 'attempts': 1, 'createdAt': '2026/05/20 - 09:10', 'cost': 0.012},
        {'id': 'sms_002', 'sender': '2000', 'recipient': '+989120000002', 'message': 'Verification code', 'status': 'Queued', 'attempts': 0, 'createdAt': '2026/05/20 - 09:12', 'cost': 0.012},
        {'id': 'sms_003', 'sender': '1000', 'recipient': '+989120000003', 'message': 'Campaign sample', 'status': 'Failed', 'attempts': 3, 'createdAt': '2026/05/20 - 09:13', 'cost': 0.000},
    ])
    _insert_many('Sms', [
        {'id': 'out_001', 'sender': '1000', 'recipient': '+989120000004', 'message': 'Queued outbound SMS', 'status': 'Queued', 'createdAt': '2026/05/20 - 10:00'},
    ])

    # Routing and rates
    _insert_many('MessageLimits', [
        {'id': 'limit_alpha', 'name': 'Alpha Daily Limit', 'maxPerMinute': 600, 'maxPerDay': 200000, 'accountId': 'acc_alpha', 'status': 'Active'},
        {'id': 'limit_orion', 'name': 'Orion OTP Limit', 'maxPerMinute': 300, 'maxPerDay': 80000, 'accountId': 'acc_orion', 'status': 'Active'},
    ])
    _insert_many('RouteContext', [
        {'id': 'ctx_ir_a2p', 'name': 'Iran A2P Context', 'countryId': 'country_ir', 'productId': 'prod_a2p', 'priority': 1, 'description': 'Domestic A2P traffic'},
        {'id': 'ctx_global_otp', 'name': 'Global OTP Context', 'countryId': 'country_ae', 'productId': 'prod_otp', 'priority': 2, 'description': 'International OTP backup'},
    ])
    _insert_many('RoutingRules', [
        {'id': 'route_iran_primary', 'name': 'Iran Primary Route', 'routeContextId': 'ctx_ir_a2p', 'carrierIds': ['car_mci', 'car_mtn'], 'priority': 1, 'status': 'Active'},
        {'id': 'route_global_backup', 'name': 'Global Backup Route', 'routeContextId': 'ctx_global_otp', 'carrierIds': ['car_global'], 'priority': 2, 'status': 'Testing'},
    ])
    _insert_many('FormulaRoutingFormulaTemplate', [
        {'id': 'formula_cost_quality', 'name': 'Cost + Quality Formula', 'formula': 'score = quality * 0.7 - cost * 0.3', 'description': 'Routing score formula', 'enabled': True},
        {'id': 'formula_failover', 'name': 'Failover Formula', 'formula': 'use backup when primary_status != active', 'description': 'Failover rule', 'enabled': True},
    ])
    _insert_many('RateSheetParsing', [
        {'id': 'rate_sheet_mci_may', 'name': 'MCI May Rate Sheet', 'fileName': 'mci_may_rates.xlsx', 'carrierId': 'car_mci', 'status': 'Parsed', 'description': 'Parsed rate sheet'},
        {'id': 'rate_sheet_global_intl', 'name': 'International Sheet', 'fileName': 'intl_rates.csv', 'carrierId': 'car_global', 'status': 'Uploaded', 'description': 'Awaiting validation'},
    ])
    _insert_many('RateCompilation', [
        {'id': 'rate_comp_ir_may', 'name': 'Iran May Compilation', 'rateSheetId': 'rate_sheet_mci_may', 'effectiveFrom': '2026/05/01 - 00:00', 'status': 'Active', 'description': 'Compiled rates'},
        {'id': 'rate_comp_global_draft', 'name': 'Global Draft Compilation', 'rateSheetId': 'rate_sheet_global_intl', 'effectiveFrom': '2026/06/01 - 00:00', 'status': 'Draft', 'description': 'Draft compilation'},
    ])
    _insert_many('SmsRatesSettings', [
        {'id': 'rate_ir_mci', 'name': 'IR MCI A2P Rate', 'countryId': 'country_ir', 'carrierId': 'car_mci', 'price': 0.012, 'currencyId': 'cur_usd', 'status': 'Active'},
        {'id': 'rate_ir_mtn', 'name': 'IR MTN OTP Rate', 'countryId': 'country_ir', 'carrierId': 'car_mtn', 'price': 0.014, 'currencyId': 'cur_usd', 'status': 'Active'},
    ])
    _insert_many('EmailRule', [
        {'id': 'email_rule_rates', 'name': 'Carrier Rate Mail Rule', 'mailFromMask': '*@carrier.example', 'subjectMask': '*rate*sheet*', 'enabled': True, 'description': 'Detect incoming carrier rate sheets'},
        {'id': 'email_rule_invoice', 'name': 'Invoice Mail Rule', 'mailFromMask': '*@partner.example', 'subjectMask': '*invoice*', 'enabled': True, 'description': 'Detect partner invoice emails'},
    ])
    _insert_many('AutoImpRule', [
        {'id': 'imp_rates', 'name': 'Rate Sheet Auto Import', 'resource': 'RateSheetParsing', 'fileMask': '*.xlsx', 'enabled': True, 'description': 'Import rate sheets'},
        {'id': 'imp_contacts', 'name': 'Contact Auto Import', 'resource': 'Contact', 'fileMask': '*.csv', 'enabled': False, 'description': 'Import contact lists'},
    ])
    _insert_many('AutoRateImport', [
        {'id': 'auto_rate_main', 'name': 'Main Mailbox Rate Import', 'sourceMailboxId': 'mail_in_rates', 'schedule': 'Daily 08:00', 'enabled': True, 'status': 'Active'},
    ])
    _insert_many('SmsTranslationRule', [
        {'id': 'tr_ir_prefix', 'name': 'Normalize Iran Prefix', 'sourcePattern': '^0098', 'targetValue': '+98', 'priority': 1, 'enabled': True},
        {'id': 'tr_remove_spaces', 'name': 'Remove Spaces', 'sourcePattern': ' ', 'targetValue': '', 'priority': 2, 'enabled': True},
    ])
    _insert_many('IncomingBillingParameters', [
        {'id': 'bill_alpha_in', 'name': 'Alpha Incoming Billing', 'accountId': 'acc_alpha', 'unitPrice': 0.004, 'currencyId': 'cur_usd', 'status': 'Active'},
    ])
    _insert_many('HttpTransmitterConfig', [
        {'id': 'http_global_gateway', 'name': 'HTTP Global Gateway', 'endpointUrl': 'https://gateway.smscenter.local/send', 'method': 'POST', 'timeoutSeconds': 30, 'enabled': True},
    ])
    _insert_many('NumberSegment', [
        {'id': 'seg_ir_mobile', 'name': 'Iran Mobile Prefixes', 'prefix': '+989', 'countryId': 'country_ir', 'description': 'Iran mobile segment'},
        {'id': 'seg_ae_mobile', 'name': 'UAE Mobile Prefixes', 'prefix': '+9715', 'countryId': 'country_ae', 'description': 'UAE mobile segment'},
    ])
    _insert_many('SmsVolumeBasedDeals', [
        {'id': 'deal_alpha_1m', 'name': 'Alpha 1M Discount', 'accountId': 'acc_alpha', 'minVolume': 1000000, 'discountPercent': 7.5, 'status': 'Active'},
    ])

    # Finance
    _insert_many('BankAccounts', [
        {'id': 'bank_main_usd', 'name': 'Main USD Settlement', 'bankName': 'SMS Settlement Bank', 'iban': 'SMSC-USD-001', 'currencyId': 'cur_usd', 'status': 'Active'},
        {'id': 'bank_eur', 'name': 'EUR Partner Account', 'bankName': 'Partner Bank', 'iban': 'SMSC-EUR-001', 'currencyId': 'cur_eur', 'status': 'Active'},
    ])
    _insert_many('Invoice', [
        {'id': 'inv_001', 'invoiceNumber': 'INV-2026-001', 'accountId': 'acc_alpha', 'amount': 1200, 'currencyId': 'cur_usd', 'dueDate': '2026/05/30 - 00:00', 'status': 'Paid'},
        {'id': 'inv_002', 'invoiceNumber': 'INV-2026-002', 'accountId': 'acc_orion', 'amount': 850, 'currencyId': 'cur_usd', 'dueDate': '2026/06/10 - 00:00', 'status': 'Draft'},
    ])
    _insert_many('InvoicesExtention', [
        {'id': 'invext_tax_001', 'invoiceId': 'inv_001', 'name': 'Tax Code', 'value': 'VAT-09', 'description': 'Tax metadata'},
    ])
    _insert_many('InvoiceMapping', [
        {'id': 'invmap_001', 'invoiceId': 'inv_001', 'externalReference': 'ERP-INV-1001', 'systemName': 'ERP Core', 'status': 'Synced'},
    ])
    _insert_many('Payments', [
        {'id': 'pay_001', 'reference': 'PAY-2026-001', 'invoiceId': 'inv_001', 'accountId': 'acc_alpha', 'amount': 1200, 'paidAt': '2026/05/18 - 14:30', 'status': 'Confirmed'},
        {'id': 'pay_002', 'reference': 'PAY-2026-002', 'invoiceId': 'inv_002', 'accountId': 'acc_orion', 'amount': 200, 'paidAt': '2026/05/19 - 10:00', 'status': 'Pending'},
    ])
    _insert_many('PaymentMapping', [
        {'id': 'paymap_001', 'paymentId': 'pay_001', 'externalReference': 'BANK-TXN-001', 'bankAccountId': 'bank_main_usd', 'status': 'Matched'},
    ])
    _insert_many('Charges', [
        {'id': 'charge_alpha_sms', 'name': 'Alpha SMS Charge', 'accountId': 'acc_alpha', 'amount': 1200, 'currencyId': 'cur_usd', 'type': 'Traffic', 'status': 'Billed'},
        {'id': 'charge_orion_setup', 'name': 'Orion Setup Fee', 'accountId': 'acc_orion', 'amount': 150, 'currencyId': 'cur_usd', 'type': 'Setup', 'status': 'Open'},
    ])
    _insert_many('ChargeDetail', [
        {'id': 'chargedetail_alpha_sms', 'chargeId': 'charge_alpha_sms', 'description': '100000 SMS segments', 'amount': 1200, 'quantity': 100000, 'status': 'Final'},
    ])
    _insert_many('RecurringFee', [
        {'id': 'recfee_alpha_platform', 'name': 'Alpha Platform Fee', 'accountId': 'acc_alpha', 'amount': 99, 'period': 'Monthly', 'status': 'Active'},
    ])
    _insert_many('RecurringFees', [
        {'id': 'recfees_orion_support', 'name': 'Orion Support Fee', 'accountId': 'acc_orion', 'amount': 49, 'period': 'Monthly', 'status': 'Active'},
    ])
    _insert_many('FinancialSettings', [
        {'id': 'fin_default_currency', 'name': 'Default Currency', 'value': 'USD', 'description': 'Default billing currency', 'active': True},
        {'id': 'fin_invoice_prefix', 'name': 'Invoice Prefix', 'value': 'INV-2026', 'description': 'Invoice number prefix', 'active': True},
    ])

    # System and notification data
    _insert_many('Notifications', [
        {
            'id': 'not_delay_warning',
            'title': 'Delivery delay above threshold',
            'shortDescription': 'Global backup route p95 delay reached 8.2 seconds.',
            'type': 'operation',
            'severity': 'warning',
            'source': 'Route Quality Monitor',
            'link': '/DeliveryDelay',
            'seen': False,
            'archived': False,
            'priority': 2,
            'createdAt': '2026/05/21 - 09:15',
        },
        {
            'id': 'not_negative_margin',
            'title': 'Negative margin watch',
            'shortDescription': 'One alternate route has vendor cost higher than client price.',
            'type': 'finance',
            'severity': 'critical',
            'source': 'Margin Monitor',
            'link': '/Margin',
            'seen': False,
            'archived': False,
            'priority': 1,
            'createdAt': '2026/05/21 - 09:40',
        },
        {
            'id': 'not_rate_sheet_parsed',
            'title': 'Rate sheet parsed',
            'shortDescription': 'MCI May rate sheet is ready for compilation.',
            'type': 'rates',
            'severity': 'info',
            'source': 'Auto Import Rule',
            'link': '/ratecompilation',
            'seen': False,
            'archived': False,
            'priority': 4,
            'createdAt': '2026/05/21 - 08:30',
        },
        {
            'id': 'not_smpp_reconnected',
            'title': 'SMPP connector reconnected',
            'shortDescription': 'SMPP MCI Primary returned to online state after a short outage.',
            'type': 'system',
            'severity': 'success',
            'source': 'Channel Status',
            'link': '/smschannel',
            'seen': False,
            'archived': False,
            'priority': 3,
            'createdAt': '2026/05/21 - 10:05',
        },
        {
            'id': 'not_invoice_completed',
            'title': 'Invoice generation completed',
            'shortDescription': 'Monthly invoices were generated for active accounts.',
            'type': 'finance',
            'severity': 'info',
            'source': 'Billing Job',
            'link': '/invoice',
            'seen': True,
            'archived': False,
            'priority': 4,
            'createdAt': '2026/05/20 - 23:30',
        },
        {
            'id': 'not_seed_ready',
            'title': 'Operational data ready',
            'shortDescription': 'Core operational data and user-interface configuration are ready.',
            'type': 'system',
            'severity': 'success',
            'source': 'FastAPI Backend',
            'link': '/AdminDashboard',
            'seen': True,
            'archived': False,
            'priority': 5,
            'createdAt': '2026/05/20 - 18:00',
        },
    ])
    _insert_many('ShortCut', [
        {'id': 'scut_admin_dashboard', 'title': 'Admin Dashboard', 'shortDescription': 'SMS operations overview', 'iconField': 'bx bx-grid-alt', 'urlfield': '/AdminDashboard', 'orderField': 1, 'ownerId': 'admin@example.com', 'status': 'Active'},
        {'id': 'scut_reports', 'title': 'Report Charts', 'shortDescription': 'Traffic and delivery analytics', 'iconField': 'bx bx-bar-chart-alt-2', 'urlfield': '/ReportChart', 'orderField': 2, 'ownerId': 'admin@example.com', 'status': 'Active'},
        {'id': 'scut_data_import', 'title': 'Data Import', 'shortDescription': 'Import Excel records into CRUD tables', 'iconField': 'bx bx-upload', 'urlfield': '/DataImport', 'orderField': 3, 'ownerId': 'admin@example.com', 'status': 'Active'},
        {'id': 'scut_notifications', 'title': 'Notifications', 'shortDescription': 'Operational alerts center', 'iconField': 'bx bx-bell', 'urlfield': '/Notifications', 'orderField': 4, 'ownerId': 'admin@example.com', 'status': 'Active'},
        {'id': 'scut_operator_dashboard', 'title': 'Operator Dashboard', 'shortDescription': 'Daily traffic and route quality', 'iconField': 'bx bx-grid-alt', 'urlfield': '/AdminDashboard', 'orderField': 1, 'ownerId': 'operator@example.com', 'status': 'Active'},
        {'id': 'scut_operator_delivery', 'title': 'Delivery Delay', 'shortDescription': 'Latency and delivery monitoring', 'iconField': 'bx bx-time-five', 'urlfield': '/DeliveryDelay', 'orderField': 2, 'ownerId': 'operator@example.com', 'status': 'Active'},
    ])
    _insert_many('ServiceNotifications', [
        {'id': 'srv_not_maintenance', 'title': 'Maintenance Window', 'subject': 'Gateway maintenance', 'body': 'SMPP MCI Primary will be under maintenance during the scheduled window.', 'scheduledAt': '2026/05/26 - 23:00', 'status': 'Scheduled'},
        {'id': 'srv_not_rates', 'title': 'Rate Update', 'subject': 'New rates published', 'body': 'Rates for Iran routes were updated.', 'scheduledAt': '2026/05/22 - 09:00', 'status': 'Sent'},
    ])
    _insert_many('RateNotificationPeriod', [
        {'id': 'period_7_days', 'name': 'Seven Days Before', 'daysBefore': 7, 'enabled': True, 'description': 'Notify partners 7 days before rate changes'},
    ])
    _insert_many('IncommingEmailAccounts', [
        {'id': 'mail_in_rates', 'name': 'Incoming Rate Sheets', 'email': 'rates@smscenter.local', 'host': 'imap.smscenter.local', 'port': 993, 'enabled': True},
    ])
    _insert_many('OutgoingEmailAccounts', [
        {'id': 'mail_out_main', 'name': 'Main SMTP Account', 'email': 'noreply@smscenter.local', 'smtpHost': 'smtp.smscenter.local', 'smtpPort': 587, 'enabled': True},
    ])
    _insert_many('PartnerPortalSettings', [
        {'id': 'portal_theme', 'name': 'Portal Theme', 'value': 'dark', 'description': 'Partner portal visual theme', 'active': True},
        {'id': 'portal_registration', 'name': 'Allow Registration', 'value': 'false', 'description': 'Self-registration setting', 'active': True},
    ])
    _insert_many('SystemSetting', [
        {'id': 'sys_timezone', 'name': 'Default Timezone', 'value': 'Asia/Tehran', 'description': 'Default timezone', 'active': True},
        {'id': 'sys_retention', 'name': 'Log Retention Days', 'value': '90', 'description': 'Log retention policy', 'active': True},
    ])
    _insert_many('SystemJobs', [
        {'id': 'job_rate_import', 'name': 'Rate Import Job', 'status': 'Success', 'lastRunAt': '2026/05/20 - 08:00', 'description': 'Last rate import completed'},
        {'id': 'job_invoice_generation', 'name': 'Invoice Generation Job', 'status': 'Scheduled', 'lastRunAt': '2026/05/19 - 23:00', 'description': 'Monthly invoice generation'},
    ])
    _insert_many('LegalInfo', [
        {'id': 'legal_terms_v1', 'name': 'Terms of Service', 'version': '1.0', 'content': 'Legal terms and service conditions.', 'active': True},
    ])
    _insert_many('TraceAnalyzer', [
        {'id': 'trace_sms_001', 'traceId': 'TRC-001', 'messageId': 'sms_001', 'status': 'Delivered', 'latencyMs': 420, 'details': 'Submitted to MCI and delivered'},
        {'id': 'trace_sms_002', 'traceId': 'TRC-002', 'messageId': 'sms_002', 'status': 'Queued', 'latencyMs': 0, 'details': 'Waiting in outbound queue'},
    ])
    _insert_many('SmsTestSystem', [
        {'id': 'test_smpp', 'name': 'SMPP Connectivity Test', 'targetEndpoint': 'chan_smpp_mci', 'lastResult': 'Success', 'enabled': True},
        {'id': 'test_http', 'name': 'HTTP Gateway Test', 'targetEndpoint': 'chan_http_global', 'lastResult': 'Warning', 'enabled': True},
    ])
    _insert_many('Cartable', [
        {
            'id': 'cart_rate_review',
            'title': 'Review MCI May Rate Sheet',
            'module': 'Routing & Rates',
            'workflowType': 'Rate Approval',
            'priority': 'High',
            'status': 'Open',
            'assignedTo': 'u_admin',
            'source': 'Auto Import Rule',
            'description': 'Imported vendor rates for Iran MCI route need operator review before compilation.',
            'dueAt': '2026/05/21 - 15:00',
            'amount': 0,
            'currencyId': 'cur_usd',
            'relatedResource': '/RateCompilation',
            'relatedId': 'rate_mci_may',
            'actionLabel': 'Review rate sheet',
            'createdAt': '2026/05/20 - 08:30',
        },
        {
            'id': 'cart_invoice_approval',
            'title': 'Approve Orion Draft Invoice',
            'module': 'Finance',
            'workflowType': 'Invoice Approval',
            'priority': 'Medium',
            'status': 'Open',
            'assignedTo': 'u_admin',
            'source': 'Billing Job',
            'description': 'Draft invoice INV-2026-002 is waiting for final review before sending to the account.',
            'dueAt': '2026/05/22 - 11:30',
            'amount': 850,
            'currencyId': 'cur_usd',
            'relatedResource': '/Invoices',
            'relatedId': 'inv_002',
            'actionLabel': 'Approve invoice',
            'createdAt': '2026/05/20 - 09:00',
        },
        {
            'id': 'cart_payment_mapping',
            'title': 'Map Pending Bank Payment',
            'module': 'Finance',
            'workflowType': 'Payment Mapping',
            'priority': 'Medium',
            'status': 'Open',
            'assignedTo': 'u_admin',
            'source': 'Bank Statement Parser',
            'description': 'PAY-2026-002 was imported from the bank feed and needs to be mapped to its invoice.',
            'dueAt': '2026/05/21 - 16:00',
            'amount': 200,
            'currencyId': 'cur_usd',
            'relatedResource': '/Payment',
            'relatedId': 'pay_002',
            'actionLabel': 'Map payment',
            'createdAt': '2026/05/20 - 10:20',
        },
        {
            'id': 'cart_route_quality_watch',
            'title': 'Check Backup Route Quality',
            'module': 'Reports & Analytics',
            'workflowType': 'Route Monitoring',
            'priority': 'High',
            'status': 'Open',
            'assignedTo': 'u_operator',
            'source': 'Route Quality Monitor',
            'description': 'Backup route latency is above the normal threshold and should be checked.',
            'dueAt': '2026/05/21 - 14:30',
            'amount': 0,
            'currencyId': 'cur_usd',
            'relatedResource': '/DeliveryDelay',
            'relatedId': 'route_backup_global',
            'actionLabel': 'Inspect route quality',
            'createdAt': '2026/05/21 - 09:15',
        },
    ])
    _insert_many('SmsDashboard', [
        {'id': 'dash_chart_submitted', 'title': 'Submitted SMS Traffic', 'chartType': 'LineChart', 'columnName': 'partnumber', 'tableName': 'smspart', 'period': '365d', 'name': '30d', 'orderNum': 1, 'ownerId': 'admin@example.com'},
        {'id': 'dash_chart_delivered', 'title': 'Delivered SMS', 'chartType': 'ColumnChart', 'columnName': 'delivered', 'tableName': 'smspart', 'period': '365d', 'name': '30d', 'orderNum': 2, 'ownerId': 'admin@example.com'},
        {'id': 'dash_chart_status', 'title': 'Delivery Delay', 'chartType': 'LineChart', 'columnName': 'deliverydelay', 'tableName': 'smspart', 'period': '30d', 'name': '1d', 'orderNum': 3, 'ownerId': 'admin@example.com'},
        {'id': 'dash_chart_margin', 'title': 'Gross Margin', 'chartType': 'BarChart', 'columnName': 'margin', 'tableName': 'smspart', 'period': '365d', 'name': '30d', 'orderNum': 4, 'ownerId': 'admin@example.com'},
    ])
    _insert_many('Edr', [
        {'id': 'edr_001', 'messageId': 'sms_001', 'sender': '1000', 'recipient': '+989120000001', 'status': 'Delivered', 'createdAt': '2026/05/20 - 09:10', 'cost': 0.012},
        {'id': 'edr_002', 'messageId': 'sms_002', 'sender': '2000', 'recipient': '+989120000002', 'status': 'Queued', 'createdAt': '2026/05/20 - 09:12', 'cost': 0.012},
    ])
    _insert_many('ReportChart', [
        {'id': 'rep_sent_may', 'metric': 'Submitted SMS', 'period': '2026-05', 'value': 452000, 'description': 'Operational chart value'},
        {'id': 'rep_revenue_may', 'metric': 'Revenue', 'period': '2026-05', 'value': 12450, 'description': 'Operational chart value'},
    ])
    _insert_many('Margin', [
        {'id': 'margin_may', 'period': '2026-05', 'revenue': 12450, 'cost': 8120, 'margin': 4330},
    ])
    _insert_many('DeliveryDelay', [
        {'id': 'delay_may', 'period': '2026-05', 'averageDelaySeconds': 2.4, 'p95DelaySeconds': 8.2, 'status': 'Normal'},
    ])

    # Final polish: stable records for visible pages and Send SMS dropdowns.
    _insert_many('Accountent', [
        {'id': 'acc_alpha', 'name': 'Alpha Telecom Account', 'ownerUserId': 'u_admin', 'carrierId': 'car_mci', 'accountType': 'Prepaid', 'creditLimit': 50000, 'clientCredit': 18200, 'balance': 18200, 'currencyId': 'cur_usd', 'currency': 'cur_usd', 'status': 'Active', 'description': 'Primary enterprise account'},
        {'id': 'acc_orion', 'name': 'Orion Messaging Account', 'ownerUserId': 'u_admin', 'carrierId': 'car_mtn', 'accountType': 'Postpaid', 'creditLimit': 30000, 'clientCredit': 12400, 'balance': 12400, 'currencyId': 'cur_usd', 'currency': 'cur_usd', 'status': 'Active', 'description': 'Wholesale messaging customer'},
        {'id': 'acc_nova', 'name': 'Nova Partner Account', 'ownerUserId': 'u_admin', 'carrierId': 'car_global', 'accountType': 'Partner', 'creditLimit': 15000, 'clientCredit': 6800, 'balance': 6800, 'currencyId': 'cur_eur', 'currency': 'cur_eur', 'status': 'Pending', 'description': 'Partner account waiting for review'},
    ])
    _insert_many('Product', [
        {'id': 'prod_public', 'friendlyName': 'Public', 'name': 'Public A2P Messaging', 'type': 'A2P', 'direction': 'Client', 'unitId': 'unit_sms', 'carrier': 'car_mci', 'carrierId': 'car_mci', 'status': 'Active', 'description': 'Default product for client SMS submissions'},
        {'id': 'prod_otp', 'friendlyName': 'OTP Service', 'name': 'OTP Service', 'type': 'OTP', 'direction': 'Client', 'unitId': 'unit_sms', 'carrier': 'car_mci', 'carrierId': 'car_mci', 'status': 'Active', 'description': 'One-time-password messaging product'},
        {'id': 'prod_marketing', 'friendlyName': 'Marketing Traffic', 'name': 'Marketing Traffic', 'type': 'A2P', 'direction': 'Client', 'unitId': 'unit_sms', 'carrier': 'car_mtn', 'carrierId': 'car_mtn', 'status': 'Active', 'description': 'Campaign and notification traffic'},
    ])
    _insert_many('ShortCode', [
        {'id': 'sc_30001234', 'number': '30001234', 'name': 'Primary Origin', 'carrier': 'car_mci', 'carrierId': 'car_mci', 'accountId': 'acc_alpha', 'status': 'Active', 'description': 'Primary outbound origin number'},
        {'id': 'sc_30004567', 'number': '30004567', 'name': 'OTP Origin', 'carrier': 'car_mci', 'carrierId': 'car_mci', 'accountId': 'acc_alpha', 'status': 'Active', 'description': 'OTP outbound origin number'},
        {'id': 'sc_30009876', 'number': '30009876', 'name': 'Marketing Origin', 'carrier': 'car_mtn', 'carrierId': 'car_mtn', 'accountId': 'acc_orion', 'status': 'Active', 'description': 'Campaign origin number'},
    ])
    _insert_many('ContactGroup', [
        {'id': 'cg_operations', 'name': 'Operations Contacts', 'description': 'Operations recipients', 'contacts': ['cnt_ops_1', 'cnt_ops_2'], 'ownerId': 'u_admin', 'status': 'Active'},
        {'id': 'cg_customers', 'name': 'Customer Test Group', 'description': 'Customer notification recipients', 'contacts': ['cnt_customer_1', 'cnt_customer_2'], 'ownerId': 'u_admin', 'status': 'Active'},
        {'id': 'cg_partners', 'name': 'Partner Contacts', 'description': 'Partner portal recipients', 'contacts': ['cnt_partner_1', 'cnt_partner_2'], 'ownerId': 'u_admin', 'status': 'Active'},
    ])
    _insert_many('Contact', [
        {'id': 'cnt_ops_1', 'firstname': 'Sara', 'lastname': 'Operator', 'phone': '+989120000001', 'email': 'sara.ops@example.com', 'company': 'SMS Center', 'status': 'Active'},
        {'id': 'cnt_customer_1', 'firstname': 'Ali', 'lastname': 'Customer', 'phone': '+989120000002', 'email': 'ali.customer@example.com', 'company': 'Alpha Telecom', 'status': 'Active'},
        {'id': 'cnt_partner_1', 'firstname': 'Nima', 'lastname': 'Partner', 'phone': '+989120000003', 'email': 'nima.partner@example.com', 'company': 'Nova Partner', 'status': 'Active'},
    ])
    _insert_many('SmsCampaign', [
        {'id': 'camp_otp_health', 'name': 'OTP Health Check', 'productId': 'prod_otp', 'contactGroupId': 'cg_operations', 'status': 'Ready', 'scheduledAt': '2026/05/23 - 10:00', 'description': 'Operational OTP validation campaign'},
        {'id': 'camp_customer_notice', 'name': 'Customer Notification', 'productId': 'prod_public', 'contactGroupId': 'cg_customers', 'status': 'Scheduled', 'scheduledAt': '2026/05/24 - 12:00', 'description': 'Customer service notification'},
        {'id': 'camp_partner_update', 'name': 'Partner Update', 'productId': 'prod_marketing', 'contactGroupId': 'cg_partners', 'status': 'Draft', 'scheduledAt': '2026/05/25 - 09:30', 'description': 'Partner portal update notice'},
    ])
    _insert_many('Charges', [
        {'id': 'charge_setup_mci', 'name': 'MCI Setup Fee', 'accountId': 'acc_alpha', 'amount': 250, 'currencyId': 'cur_usd', 'type': 'Manual', 'status': 'Confirmed'},
        {'id': 'charge_monthly_orion', 'name': 'Orion Monthly Fee', 'accountId': 'acc_orion', 'amount': 420, 'currencyId': 'cur_usd', 'type': 'Recurring', 'status': 'Confirmed'},
        {'id': 'charge_adjustment_nova', 'name': 'Nova Adjustment', 'accountId': 'acc_nova', 'amount': 95, 'currencyId': 'cur_eur', 'type': 'Adjustment', 'status': 'Pending'},
    ])

    # Generic non-empty rows for secondary pages that are available from routing/sidebar.
    generic_resources = [
        'PaymentMapping', 'InvoiceMapping', 'BankAccounts', 'FinancialSettings', 'RecurringFee', 'RecurringFees',
        'ServiceNotifications', 'PartnerPortalSettings', 'SystemSetting', 'MenuModelPreview', 'TemplateEmail',
        'TextTemplate', 'ReplyTemplate', 'SmsPackEntity', 'SmsPackUserSubscription', 'MessageLimits',
        'SmsRatesSettings', 'IncomingBillingParameters', 'HttpTransmitterConfig', 'IncommingEmailAccounts',
        'OutgoingEmailAccounts', 'EmailRule', 'AutoImpRule', 'AutoRateCompilation', 'RoutingFeatures',
        'TranslationRules', 'TraceAnalyzer', 'RateSheetParsing', 'RateNotificationPeriod', 'VolumeBasedDetails',
        'Region', 'ProductType', 'Units', 'Tagent', 'Job', 'LegalInfo', 'SystemJobs'
    ]
    for resource_name in generic_resources:
        _insert_many(resource_name, [
            {'id': f'{resource_name.lower()}_01', 'name': f'{resource_name} Primary', 'friendlyName': f'{resource_name} Primary', 'description': 'Primary operational record', 'status': 'Active', 'active': True, 'value': 'Enabled'},
            {'id': f'{resource_name.lower()}_02', 'name': f'{resource_name} Secondary', 'friendlyName': f'{resource_name} Secondary', 'description': 'Secondary operational record', 'status': 'Active', 'active': True, 'value': 'Enabled'},
            {'id': f'{resource_name.lower()}_03', 'name': f'{resource_name} Review', 'friendlyName': f'{resource_name} Review', 'description': 'Record waiting for review', 'status': 'Pending', 'active': True, 'value': 'Pending'},
        ])
