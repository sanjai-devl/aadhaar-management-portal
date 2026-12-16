<div align="center">

<!-- Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1e3a8a,100:2563eb&height=210&section=header&text=Aadhaar%20Management%20Portal&fontSize=42&fontColor=ffffff&fontAlignY=38&desc=Modern%20React%20%2B%20Vite%20Frontend%20for%20JWT-Secured%20Aadhaar%20Record%20Management&descAlignY=58&descSize=15&animation=fadeIn" width="100%" alt="Aadhaar Management Portal Banner" />

<!-- Tech & Project Badges -->
<p>
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=0f172a" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Auth-JWT%20Bearer-0EA5E9?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT Auth" />
  <img src="https://img.shields.io/badge/Backend-Spring%20Boot%20(:8088)-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint 10" />
</p>

<p>
  <a href="#-architecture">Architecture</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-api-endpoints">API Endpoints</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Structure</a>
</p>

</div>

---

## Overview

**Aadhaar Management Portal** is a full-featured **React + Vite** frontend for managing Aadhaar identity records with **JWT Bearer authentication** and **role-based access control** against a Spring Boot REST API (`http://localhost:8088`).

This repository also includes standalone **HTML5** and **AngularJS 1.8** UI/SPA exercises under `index.html` and `loginpage/`.

---

## Architecture

After authenticating via `/api/auth/login`, the client stores the JWT in `localStorage` and probes `/api/admin/users/count` to dynamically route into either the **Admin Dashboard** or the **User Dashboard**:

```mermaid
flowchart LR
    U[User / Admin] --> UI[React + Vite UI<br/>aadhaar-frontend]
    UI -->|POST /api/auth/login| Auth[Spring Boot Auth<br/>localhost:8088]
    Auth -->|JWT Token| LS[(localStorage)]
    UI -->|GET /api/admin/users/count<br/>Bearer Token| Role{Role Check}
    Role -->|200 OK| Admin[AdminDashboard]
    Role -->|401 / 403| User[User Dashboard]
    Admin & User -->|CRUD & Search<br/>/api/aadhaar| API[(Spring Boot REST API)]
```

---

## Key Features

| Module | Capabilities | Source |
| :--- | :--- | :--- |
| **Landing & Navigation** | Hero showcase, feature highlights, and seamless auth routing | [`Home.jsx`](aadhaar-frontend/src/Home.jsx), [`App.jsx`](aadhaar-frontend/src/App.jsx) |
| **Authentication & Recovery** | User registration, JWT login, forgot password & token reset flow | [`Login.jsx`](aadhaar-frontend/src/Login.jsx), [`Register.jsx`](aadhaar-frontend/src/Register.jsx), [`ForgotPassword.jsx`](aadhaar-frontend/src/ForgotPassword.jsx) |
| **Role-Based Dashboards** | Automatic switching between Admin and User workspaces | [`AdminDashboard.jsx`](aadhaar-frontend/src/AdminDashboard.jsx), [`Dashboard.jsx`](aadhaar-frontend/src/Dashboard.jsx) |
| **Aadhaar Record CRUD** | Create, view, search (by ID or filters), and update Aadhaar records | [`Dashboard.jsx`](aadhaar-frontend/src/Dashboard.jsx), [`AdminDashboard.jsx`](aadhaar-frontend/src/AdminDashboard.jsx) |
| **Account Management** | Profile view and password update components | [`Profile.jsx`](aadhaar-frontend/src/Profile.jsx), [`ChangePassword.jsx`](aadhaar-frontend/src/ChangePassword.jsx) |

---

## API Endpoints

The frontend communicates with a Spring Boot backend at `http://localhost:8088`:

<details>
<summary><strong>View REST API Integration Table</strong></summary>

| Feature | Method | Endpoint | Used In |
| :--- | :--- | :--- | :--- |
| User Registration | `POST` | `/api/auth/register` | `Register.jsx` |
| User Login (JWT) | `POST` | `/api/auth/login` | `Login.jsx` |
| Forgot Password | `POST` | `/api/auth/forgot-password` | `ForgotPassword.jsx` |
| Reset Password | `POST` | `/api/auth/reset-password` | `ForgotPassword.jsx` |
| Admin Role Verification | `GET` | `/api/admin/users/count` | `App.jsx` |
| List Aadhaar Records | `GET` | `/api/aadhaar` | `Dashboard.jsx`, `AdminDashboard.jsx` |
| Create Aadhaar Record | `POST` | `/api/aadhaar` | `Dashboard.jsx`, `AdminDashboard.jsx` |
| Get Aadhaar by ID | `GET` | `/api/aadhaar/{id}` | `Dashboard.jsx`, `AdminDashboard.jsx` |
| Update Aadhaar Record | `PUT` | `/api/aadhaar/{id}` | `Dashboard.jsx`, `AdminDashboard.jsx` |
| Search Aadhaar Records | `GET` | `/api/aadhaar/search/...` | `Dashboard.jsx`, `AdminDashboard.jsx` |

</details>

---

## Project Structure

```text
aadhaar-management-portal/
├── aadhaar-frontend/                # Main React 19 + Vite 8 Application
│   ├── public/                      # Static icons & favicon
│   ├── src/
│   │   ├── App.jsx                  # State router & JWT role verification
│   │   ├── Home.jsx                 # Landing page
│   │   ├── Login.jsx                # JWT login form
│   │   ├── Register.jsx             # Account registration
│   │   ├── ForgotPassword.jsx       # Password recovery flow
│   │   ├── Dashboard.jsx            # User Aadhaar CRUD & search UI
│   │   ├── AdminDashboard.jsx       # Admin Aadhaar management UI
│   │   ├── Profile.jsx              # User profile view
│   │   └── ChangePassword.jsx       # Password update view
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js
├── loginpage/                       # AngularJS 1.8.2 Practice Demos
│   ├── index.html                   # Login validation demo
│   └── express-server/
│       └── index.html               # AngularJS ngRoute SPA demo
└── index.html                       # Static HTML product page demo
```

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` and `npm`
- Running **Spring Boot** backend on `http://localhost:8088`

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/sanjai-devl/aadhaar-management-portal.git

# 2. Navigate to the React frontend
cd aadhaar-management-portal/aadhaar-frontend

# 3. Install dependencies
npm install

# 4. Start the Vite dev server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the frontend codebase |

---

<div align="center">

Built by **[Sanjai](https://github.com/sanjai-devl)** • [GitHub](https://github.com/sanjai-devl) • [sanjaicpp@gmail.com](mailto:sanjaicpp@gmail.com)

</div>
