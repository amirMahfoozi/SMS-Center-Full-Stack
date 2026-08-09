# Deployment Guide

This guide publishes the Angular frontend on GitHub Pages and deploys the FastAPI backend as a web service.

## 1. Repository layout

Create one parent repository:

```text
SMS-Center/
├── frontend/
├── backend/
├── assets/
├── README.md
└── .gitignore
```

Copy the contents of your current `SMS_Center_Frontend` folder into `frontend/`.

Copy the contents of your current `smscenter-backend-fastapi` folder into `backend/`.

Do not copy `frontend/node_modules`, `frontend/.angular`, `backend/.venv`, or `backend/.env`.

## 2. Create and push the GitHub repository

Create a GitHub repository, for example:

```text
SMS-Center-Full-Stack
```

From the repository root:

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit: SMS Center full-stack platform"
git remote add origin https://github.com/amirMahfoozi/SMS-Center-Full-Stack.git
git push -u origin main
```

If the GitHub repository was initialized with a starter README and you intentionally want your local repository to replace it:

```bash
git push -u origin main --force
```

## 3. Deploy the FastAPI backend

GitHub Pages cannot run Python/FastAPI server code, so deploy the backend as a web service.

On Render:

- Connect the GitHub repository.
- Choose **Web Service**.
- Set **Root Directory** to `backend`.
- Runtime: Python.
- Build command:

```bash
pip install -r requirements.txt
```

- Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Do not use `--reload` in production.

Copy the variables from your local `backend/.env` into the hosting provider's environment-variable/secret settings. Do not upload the `.env` file.

After deployment you should receive an HTTPS API URL similar to:

```text
https://sms-center-api.onrender.com
```

Test:

```text
https://sms-center-api.onrender.com/docs
```

### SQLite warning

A hosted web service normally has ephemeral local storage unless persistent storage is explicitly configured. SQLite is therefore suitable for a temporary/demo deployment only if you can tolerate reset data.

For a durable public demo, migrate the deployment database to PostgreSQL or attach provider-supported persistent storage.

## 4. Configure FastAPI CORS

Because GitHub Pages and the FastAPI service use different origins, the backend must explicitly allow the frontend.

In the FastAPI application:

```python
from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:4200",
    "https://amirmahfoozi.github.io",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

If you later use a custom frontend domain, add that origin too.

Do not use `allow_origins=["*"]` with credentialed authentication.

## 5. Point Angular to the production API

Search your Angular source code for hard-coded development endpoints.

PowerShell:

```powershell
Get-ChildItem -Path .\frontend\src -Recurse -File |
  Select-String -Pattern 'localhost|30036|http://'
```

Git Bash / WSL:

```bash
grep -RInE 'localhost|30036|http://' frontend/src
```

Replace the production API base URL with the deployed HTTPS backend URL.

If the project already uses Angular environments, a clean setup is:

```ts
// production
export const environment = {
  production: true,
  apiUrl: 'https://sms-center-api.onrender.com'
};
```

and for local development:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:30036'
};
```

If your project does not currently use Angular environment configuration, wire the API service first before deploying.

## 6. Deploy Angular to GitHub Pages

From `frontend/`:

```bash
npm install
ng add angular-cli-ghpages
ng deploy --base-href=/SMS-Center-Full-Stack/
```

The deployment tool publishes the production build to a `gh-pages` branch.

On GitHub:

```text
Repository
→ Settings
→ Pages
→ Build and deployment
→ Deploy from a branch
→ gh-pages
→ /(root)
```

Your site will then be available at:

```text
https://amirMahfoozi.github.io/SMS-Center-Full-Stack/
```

If you choose a different repository name, replace `SMS-Center-Full-Stack` in both the command and URL.

## 7. Final checks

Open the deployed frontend and verify:

- login request reaches the HTTPS backend
- no CORS errors appear in DevTools
- no requests still point to `localhost:30036`
- browser refresh works on Angular routes
- API requests use HTTPS
- only demo/synthetic data is visible
- no secrets are present in the GitHub repository
