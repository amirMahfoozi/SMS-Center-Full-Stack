# SMS Center Backend - FastAPI

Clean FastAPI + SQLite backend for the Angular SMS Center frontend.

## Default admin

- Email: `admin@example.com`
- Password: `admin1234`

## Run

```bash
python -m venv .venv
# Windows:
# .venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 30036
```

Open:

```text
http://localhost:30036/
http://localhost:30036/docs
```

## Notes

This backend intentionally focuses on website/platform features: authentication, users, roles, menu/sidebar, entity metadata, generic CRUD, notifications, dashboard data, and seed data. It does not implement real telecom/SMS business logic.

The database file is created automatically at:

```text
data/app.db
```

To reset demo data, stop the server and delete `data/app.db`, then start the server again.

## Week 5 CRUD compatibility test

After starting the backend, run the Week 5 checker from the backend root:

```bash
python tools/crud_compatibility_check.py
```

It logs in as `admin@example.com`, checks the important Angular table resources, verifies `/Entitydefin` metadata, list pagination/search/sort, and performs a safe create/update/delete smoke test with temporary records.

Read-only check only:

```bash
python tools/crud_compatibility_check.py --no-write
```

JSON output for attaching to the internship report:

```bash
python tools/crud_compatibility_check.py --json > week5-crud-report.json
```

## Week 6 analytics and dashboard endpoints

This backend now includes simulated SMS operations analytics for the internship demo. The analytics are intentionally mock/sample data, not real telecom traffic.

Main endpoints used by Angular:

- `GET /DashboardStats` - KPI cards, SMS traffic trend, delivery status mix, carrier traffic, revenue/cost chart, route quality, channel status, and operational alerts.
- `GET /queryBase/interval?field=partnumber&tbl=smspart&period=365d&interval=30d` - legacy chart endpoint expected by the Angular report components.
- `GET /SmsStatistics?search=...` - compatibility endpoint for the report search and drill-down controls.

Useful validation command:

```bash
python tools/week6_analytics_check.py
```

Expected result:

```text
Result: PASS
```

## Week 7 UX, Notifications and Role Polish

This backend now includes the Week 7 demo-polish layer:

- `GET /NotificationCenter/` returns unread notification count, severity summary, and dropdown-ready notification items.
- `POST /NotificationCenter/{id}/read` marks one notification as read.
- `POST /NotificationCenter/read-all` marks all active notifications as read.
- `POST /NotificationCenter/{id}/archive` hides a notification from the notification center.
- Sidebar menu rows are filtered by the current user's role.
- Demo users are seeded for the presentation:
  - `admin@example.com / admin1234` sees the full platform.
  - `operator@example.com / operator1234` sees operations, messaging, routing and reports.
  - `partner@example.com / partner1234` sees a limited partner/reporting view.

Run the Week 7 check while FastAPI is running:

```bash
python tools/week7_ux_check.py
```

Expected result:

```text
Result: PASS
```
