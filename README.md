# Aadhaar Management Portal

A web-based **Aadhaar Management System** frontend built with **React** and **Vite**, designed to connect with a Spring Boot REST API using JWT authentication, alongside practice HTML/AngularJS pages.

## Project Structure

```text
.
├── aadhaar-frontend/             # Main React + Vite Aadhaar Management System UI
│   ├── public/                   # Static public assets
│   └── src/
│       ├── App.jsx               # Root router & role-based dashboard switching
│       ├── Home.jsx              # Landing page
│       ├── Login.jsx             # User login
│       ├── Register.jsx          # New user registration
│       ├── ForgotPassword.jsx    # Forgot & reset password flow
│       ├── Dashboard.jsx         # User Aadhaar records dashboard
│       ├── AdminDashboard.jsx    # Admin Aadhaar records dashboard
│       ├── Profile.jsx           # User profile view
│       └── ChangePassword.jsx    # Change password view
├── loginpage/                    # AngularJS 1.8 practice pages
│   ├── index.html                # Simple AngularJS login demo
│   └── express-server/
│       └── index.html            # AngularJS SPA routing demo (ngRoute)
└── index.html                    # Static HTML product page demo
```

## Features (`aadhaar-frontend`)

- **Authentication & Security:** Register, login, forgot/reset password, change password, and JWT Bearer token handling via `localStorage`.
- **Role-Based Access:** Automatically checks admin privileges (`GET /api/admin/users/count`) after login to open either `AdminDashboard` or `Dashboard`.
- **Aadhaar Record Management:**
  - Create new Aadhaar records (`POST /api/aadhaar`)
  - View Aadhaar records (`GET /api/aadhaar`)
  - Search records by ID or filter (`GET /api/aadhaar/{id}`, `/api/aadhaar/search/...`)
  - Update existing Aadhaar details (`PUT /api/aadhaar/{id}`)

## Tech Stack

- **Frontend:** React 19, Vite 8, CSS
- **Linting:** ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Backend Expected:** Spring Boot REST API running at `http://localhost:8088`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- Running Spring Boot backend server on `http://localhost:8088`

### Run the Aadhaar Frontend Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sanjai-devl/aadhaar-management-portal.git
   cd aadhaar-management-portal/aadhaar-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Run ESLint:
   ```bash
   npm run lint
   ```

## Author

- **Sanjai** — [@sanjai-devl](https://github.com/sanjai-devl)
