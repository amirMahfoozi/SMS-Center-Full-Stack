MENU_MODEL = [
    {'id': 'm_dashboard', 'name': '01', 'viewName': 'Dashboard', 'icon': 'bx bx-home-circle', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_home', 'name': '01-01', 'viewName': 'Home', 'icon': 'bx bx-home', 'urlfield': '/home', 'color': '#696cff', 'parentId': 'm_dashboard', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_admin_dashboard', 'name': '01-02', 'viewName': 'Admin Dashboard', 'icon': 'bx bx-grid-alt', 'urlfield': '/admindashboard', 'color': '#696cff', 'parentId': 'm_dashboard', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_administration', 'name': '02', 'viewName': 'Administration', 'icon': 'bx bx-cog', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_user', 'name': '02-01', 'viewName': 'User', 'icon': 'bx bx-user', 'urlfield': '/user', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_role', 'name': '02-02', 'viewName': 'Role', 'icon': 'bx bx-shield-quarter', 'urlfield': '/role', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_privilege', 'name': '02-03', 'viewName': 'Privilege', 'icon': 'bx bx-key', 'urlfield': '/privilege', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_account', 'name': '02-04', 'viewName': 'Account', 'icon': 'bx bx-user-circle', 'urlfield': '/account', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_carrier', 'name': '02-05', 'viewName': 'Carrier', 'icon': 'bx bx-buildings', 'urlfield': '/carrier', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_agreement', 'name': '02-06', 'viewName': 'Agreement', 'icon': 'bx bx-file', 'urlfield': '/agreement', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_product', 'name': '02-07', 'viewName': 'Product', 'icon': 'bx bx-box', 'urlfield': '/product', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_currency', 'name': '02-08', 'viewName': 'Currency', 'icon': 'bx bx-dollar-circle', 'urlfield': '/currency', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_country', 'name': '02-09', 'viewName': 'Country', 'icon': 'bx bx-world', 'urlfield': '/country', 'color': '#696cff', 'parentId': 'm_administration', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_messaging', 'name': '03', 'viewName': 'Messaging', 'icon': 'bx bx-message-rounded-dots', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_sms_log', 'name': '03-01', 'viewName': 'SMS Log', 'icon': 'bx bx-message-square-dots', 'urlfield': '/smslog', 'color': '#696cff', 'parentId': 'm_messaging', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_send_sms', 'name': '03-02', 'viewName': 'Send SMS', 'icon': 'bx bx-send', 'urlfield': '/sendSMS', 'color': '#696cff', 'parentId': 'm_messaging', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_campaign', 'name': '03-03', 'viewName': 'SMS Campaign', 'icon': 'bx bx-message-square-dots', 'urlfield': '/smscampaign', 'color': '#696cff', 'parentId': 'm_messaging', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_channel', 'name': '03-04', 'viewName': 'SMS Channel', 'icon': 'bx bx-transfer-alt', 'urlfield': '/smschannel', 'color': '#696cff', 'parentId': 'm_messaging', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_sms_poi', 'name': '03-05', 'viewName': 'SMS POI', 'icon': 'bx bx-network-chart', 'urlfield': '/smspoi', 'color': '#696cff', 'parentId': 'm_messaging', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_routing', 'name': '04', 'viewName': 'Routing & Rates', 'icon': 'bx bx-git-branch', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_routing_rules', 'name': '04-01', 'viewName': 'Routing Rules', 'icon': 'bx bx-sitemap', 'urlfield': '/routingrules', 'color': '#696cff', 'parentId': 'm_routing', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_route_context', 'name': '04-02', 'viewName': 'Route Context', 'icon': 'bx bx-map-pin', 'urlfield': '/routecontext', 'color': '#696cff', 'parentId': 'm_routing', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_rate_compilation', 'name': '04-03', 'viewName': 'Rate Compilation', 'icon': 'bx bx-line-chart', 'urlfield': '/ratecompilation', 'color': '#696cff', 'parentId': 'm_routing', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_email_rule', 'name': '04-04', 'viewName': 'Email Rule', 'icon': 'bx bx-envelope', 'urlfield': '/emailrule', 'color': '#696cff', 'parentId': 'm_routing', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_reports', 'name': '05', 'viewName': 'Reports & Analytics', 'icon': 'bx bx-bar-chart-alt-2', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_report_chart', 'name': '05-01', 'viewName': 'Report Chart', 'icon': 'bx bx-bar-chart-square', 'urlfield': '/reportchart', 'color': '#696cff', 'parentId': 'm_reports', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_margin', 'name': '05-02', 'viewName': 'Margin', 'icon': 'bx bx-trending-up', 'urlfield': '/margin', 'color': '#696cff', 'parentId': 'm_reports', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_delivery_delay', 'name': '05-03', 'viewName': 'Delivery Delay', 'icon': 'bx bx-time-five', 'urlfield': '/deliverydelay', 'color': '#696cff', 'parentId': 'm_reports', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_edr', 'name': '05-04', 'viewName': 'EDR', 'icon': 'bx bx-data', 'urlfield': '/edr', 'color': '#696cff', 'parentId': 'm_reports', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_finance', 'name': '06', 'viewName': 'Finance', 'icon': 'bx bx-wallet', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_invoice', 'name': '06-01', 'viewName': 'Invoice', 'icon': 'bx bx-receipt', 'urlfield': '/invoice', 'color': '#696cff', 'parentId': 'm_finance', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_payment', 'name': '06-02', 'viewName': 'Payment', 'icon': 'bx bx-credit-card', 'urlfield': '/payment', 'color': '#696cff', 'parentId': 'm_finance', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_charge', 'name': '06-03', 'viewName': 'Charge', 'icon': 'bx bx-dollar-circle', 'urlfield': '/charge', 'color': '#696cff', 'parentId': 'm_finance', 'roleName': ['ADMIN_Rolestore']},

    {'id': 'm_system', 'name': '07', 'viewName': 'System', 'icon': 'bx bx-server', 'urlfield': '', 'color': '#696cff', 'parentId': None, 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_notifications', 'name': '07-01', 'viewName': 'Notifications', 'icon': 'bx bx-bell', 'urlfield': '/notifications', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_service_notifications', 'name': '07-02', 'viewName': 'Service Notifications', 'icon': 'bx bx-bell-plus', 'urlfield': '/servicenotifications', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_partner_portal', 'name': '07-03', 'viewName': 'Partner Portal Settings', 'icon': 'bx bx-globe', 'urlfield': '/partnerportalsettings', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_system_setting', 'name': '07-04', 'viewName': 'System Setting', 'icon': 'bx bx-slider', 'urlfield': '/systemsetting', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_data_import', 'name': '07-05', 'viewName': 'Data Import', 'icon': 'bx bx-upload', 'urlfield': '/dataimport', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
    {'id': 'm_menu_model', 'name': '07-06', 'viewName': 'Menu Model', 'icon': 'bx bx-list-ul', 'urlfield': '/menumodel', 'color': '#696cff', 'parentId': 'm_system', 'roleName': ['ADMIN_Rolestore']},
]

# Role polish: keep Administrator full-access, but allow realistic
# limited sidebars for Operator and Partner role-specific users.  The Angular menu
# component already searches roleName~<roleId>, so this metadata is enough for
# a clean access-control scenario without implementing telecom authorization rules.
_OPERATOR_MENU_IDS = {
    'm_dashboard', 'm_home', 'm_admin_dashboard',
    'm_messaging', 'm_sms_log', 'm_send_sms', 'm_campaign', 'm_channel', 'm_sms_poi',
    'm_routing', 'm_routing_rules', 'm_route_context', 'm_rate_compilation', 'm_email_rule',
    'm_reports', 'm_report_chart', 'm_margin', 'm_delivery_delay', 'm_edr',
    'm_system', 'm_notifications', 'm_service_notifications',
}
_PARTNER_MENU_IDS = {
    'm_dashboard', 'm_home',
    'm_reports', 'm_report_chart', 'm_delivery_delay', 'm_edr',
    'm_finance', 'm_invoice', 'm_payment',
    'm_system', 'm_notifications',
}

for _item in MENU_MODEL:
    _roles = set(_item.get('roleName') or [])
    if _item.get('id') in _OPERATOR_MENU_IDS:
        _roles.add('OPERATOR_Rolestore')
    if _item.get('id') in _PARTNER_MENU_IDS:
        _roles.add('PARTNER_Rolestore')
    _item['roleName'] = sorted(_roles)
