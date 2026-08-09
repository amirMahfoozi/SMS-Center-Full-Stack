# SMS Center

### Full-Stack Enterprise Messaging Operations Platform

A modular web-based administration platform for managing the software and operational layer of an SMS service environment. The system was designed and implemented during a **240-hour full-stack software engineering internship at Pendar Pajouh**, with responsibility spanning requirements analysis, backend development, frontend engineering, database integration, authentication, reusable administrative tooling, analytics, and user experience.

> **Scope note:** this repository represents the web and management platform. Direct integration with production telecom/SMS network infrastructure was outside the scope of the internship implementation.

<p align="center">
  <img src="assets/screenshots/dashboard.png" alt="SMS Center dashboard" width="900">
</p>

## Overview

SMS Center was built as a modular enterprise-style administration system rather than a collection of independent pages. The architecture separates the Angular frontend from a FastAPI backend and exposes application functionality through REST APIs.

The project evolved over eight development stages: requirements and architecture, backend infrastructure, frontend integration, metadata-driven administration, data import, dashboards and analytics, operational workflows, and final UX/i18n refinement.

### Core capabilities

- **JWT-based authentication** with protected API routes and user identity management
- **Role-aware administration** for users, roles, accounts, carriers, products, agreements, and related entities
- **Dynamic navigation** populated from backend-managed menu definitions
- **Metadata-driven generic CRUD** to reduce repeated code across administrative entities
- **Reusable data tables** with search, sorting, pagination, loading states, and column selection
- **Validated create/update forms** connected to REST API endpoints
- **Excel import workflow** with destination selection, preview, field mapping, and import confirmation
- **Operational dashboard** with KPI cards and analytical visualizations
- **Reporting views** for traffic, delivery status, routes, carrier activity, and financial indicators
- **Notification center** with severity, status, source, timestamps, and lifecycle actions
- **Cartable / operational work queue** for tasks that require review or action
- **SMS submission interfaces** for single and grouped message workflows
- **Account balance and credit management**
- **Bilingual Persian/English UI**
- **Light and dark themes**
- **User profile, account settings, help pages, shortcuts, and guided onboarding**

## Architecture

```text
                         ┌───────────────────────────┐
                         │      Angular Frontend     │
                         │                           │
                         │  Routing / Components     │
                         │  Reusable Tables & Forms  │
                         │  Dashboards / Reports     │
                         │  i18n / Themes / UX       │
                         └─────────────┬─────────────┘
                                       │
                                  HTTPS / REST
                                       │
                         ┌─────────────▼─────────────┐
                         │      FastAPI Backend      │
                         │                           │
                         │  Routers                  │
                         │  Services                 │
                         │  Schemas / Validation     │
                         │  Authentication / JWT     │
                         │  Generic CRUD             │
                         │  Analytics Endpoints      │
                         └─────────────┬─────────────┘
                                       │
                         ┌─────────────▼─────────────┐
                         │          SQLite           │
                         │ Users / Roles / Menus     │
                         │ Operational Entities      │
                         │ Application State         │
                         └───────────────────────────┘
```

The backend follows a modular separation of concerns: API routes, service-layer logic, persistence models, request/response schemas, database configuration, and core authentication/configuration utilities. This structure was chosen to keep a growing number of administrative modules maintainable.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Angular, TypeScript |
| Backend | Python, FastAPI |
| API | REST |
| Authentication | JWT, password hashing |
| Database | SQLite |
| Frontend state/integration | Angular services |
| Visualization | Dashboard KPI cards and charts |
| Deployment | GitHub Pages (frontend) + external FastAPI web service |
| Development | Git, VS Code, browser developer tools, Postman |

## Authentication and Authorization

The authentication flow is based on email/password login:

```text
Credentials
    │
    ▼
FastAPI authentication endpoint
    │
    ├── validate account
    ├── verify password hash
    └── issue JWT
    │
    ▼
Angular client
    │
    └── sends token with protected API requests
```

Role information is used by the application to support differentiated administrative access and role-aware navigation.

## Metadata-Driven Administration

A major engineering decision was to avoid implementing every administrative entity as an isolated CRUD application.

The backend provides generalized resource operations, while the frontend uses reusable tables/forms and entity definitions to render repeated administrative workflows. This reduces duplication when adding modules such as users, accounts, carriers, products, agreements, and other system resources.

<p align="center">
  <img src="assets/screenshots/crud-management.png" alt="Administrative CRUD interface" width="900">
</p>

Reusable table functionality includes:

- server/API-backed data loading
- pagination
- field search
- sorting
- configurable visible columns
- create/edit/delete actions
- loading/error states
- form validation

## Data Import Pipeline

For bulk administrative data, the platform includes a staged Excel import workflow:

```text
Upload workbook
      ↓
Select destination entity
      ↓
Preview records
      ↓
Map spreadsheet columns
      ↓
Validate mapping/data
      ↓
Import records
```

This avoids forcing operators to create large numbers of records manually and provides a controlled preview/mapping step before persistence.

## Analytics and Reporting

The dashboard transforms operational data into higher-level indicators rather than exposing only raw tables.

<p align="center">
  <img src="assets/screenshots/analytics.png" alt="SMS Center analytics" width="900">
</p>

Representative dashboard dimensions include:

- submitted and delivered message volume
- delivery rate
- queued/failed messages
- active routes
- gross margin
- SMS traffic trends
- delivery-state distribution
- carrier traffic
- revenue versus vendor cost

Backend analytics endpoints prepare data for frontend visualization and reporting components.

## Notifications and Operational Workflows

The notification module models system events with properties such as severity, status, source, creation time, and descriptive context.

<p align="center">
  <img src="assets/screenshots/notifications.png" alt="Notification center" width="900">
</p>

The **Cartable** workspace extends this concept into actionable work items. It provides a queue for operational and financial review activities such as route-quality checks, payment matching, and invoice review.

<p align="center">
  <img src="assets/screenshots/cartable.png" alt="Cartable workspace" width="900">
</p>

## SMS Workflow

The messaging UI supports single-recipient and grouped submission workflows using configured products, origin numbers, and recipient groups.

<p align="center">
  <img src="assets/screenshots/send-sms.png" alt="SMS submission interface" width="900">
</p>

The repository focuses on the software workflow and administrative interface. Production telecom gateway/network integration is intentionally not claimed as part of this implementation.

## Finance and Account Credit

The finance experience includes account balance visibility and controlled balance-increase operations.

<p align="center">
  <img src="assets/screenshots/account-balance.png" alt="Account balance workspace" width="900">
</p>

This area demonstrates coordination between form state, backend persistence, and finance-oriented administrative views.

## UX and Product Engineering

The project was also treated as a product-engineering exercise rather than only an API implementation.

UX work included:

- consistent application layout with sidebar/navbar navigation
- empty/loading/error states
- success and failure feedback
- responsive administrative components
- dark/light theme consistency
- Persian/English localization
- localized number presentation
- profile and account settings
- contextual help
- shortcuts
- guided onboarding

## Repository Structure

The recommended public repository layout is:

```text
SMS-Center/
├── frontend/                # Angular application
│   ├── src/
│   ├── angular.json
│   ├── package.json
│   └── ...
│
├── backend/                 # FastAPI application
│   ├── app/
│   ├── data/
│   ├── tools/
│   ├── requirements.txt
│   └── ...
│
├── assets/
│   └── screenshots/
│
├── README.md
└── .gitignore
```

Do **not** commit local virtual environments, Node modules, API/JWT secrets, private `.env` files, runtime uploads, or unsanitized production/customer data.

## Running Locally

### Backend

From `backend/`:

```bash
python -m venv .venv

# Linux / macOS / Git Bash / WSL
source .venv/bin/activate

# Windows PowerShell
# .\.venv\Scripts\Activate.ps1

pip install -r requirements.txt

uvicorn app.main:app \
  --reload \
  --host 0.0.0.0 \
  --port 30036
```

The development API is then available at:

```text
http://localhost:30036
```

FastAPI's interactive API documentation is typically available at:

```text
http://localhost:30036/docs
```

### Frontend

From `frontend/`:

```bash
npm install
ng serve
```

The Angular development server is normally available at:

```text
http://localhost:4200
```

Configure the development frontend to call:

```text
http://localhost:30036
```

## Production Deployment

The portfolio deployment uses two independent services:

```text
GitHub Pages
Angular static production build
        │
        │ HTTPS API requests
        ▼
FastAPI web service
(Render or another ASGI-compatible host)
```

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for the full deployment procedure.

## Security Notes

Before publishing this project:

- never commit `backend/.env`
- never commit JWT secret keys or API credentials
- remove real customer/account/phone-number data
- use only synthetic/demo SMS records
- sanitize SQLite databases before publication
- do not publish production telecom credentials
- rotate any credential that has ever been committed
- configure production CORS to explicit trusted frontend origins

## Internship Context

This application was developed during a full-stack software engineering internship at **Pendar Pajouh**, with approximately **240 hours of implementation over eight weeks**.

The work focused on the software and management layer of an enterprise SMS operations platform: system architecture, backend APIs, frontend development, database integration, authentication, reusable administration components, analytics, operational workflows, and product-level UX refinement.

## Future Engineering Improvements

For a production-scale deployment, the natural next steps include:

- migrate persistent application storage from SQLite to PostgreSQL
- add automated backend tests
- add Angular component and end-to-end tests
- add database migrations
- introduce structured logging and observability
- containerize the full development stack
- add CI/CD checks
- strengthen role/permission enforcement at the API level
- connect administrative workflows to production telecom services
- add audit logging for sensitive administrative actions

---

**Author:** Amir Mohammad Mahfoozi  
**Role:** Full-Stack Developer / Software Engineering Intern
