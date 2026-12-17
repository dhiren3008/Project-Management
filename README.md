# Project Management

A modern, responsive project management web application built with React, Redux, Tailwind CSS, and Recharts. Manage projects, tasks, and team members from a unified dashboard with role-based authentication and real-time analytics.

**[Live Demo](https://project-management-coral-nu.vercel.app)**

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux-5-764ABC?style=flat-square&logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

## Features

- **Dashboard Overview**: Summary stat cards, task status distribution chart (`Recharts`), and project health tracking.
- **Project Management**: Full CRUD operations with search/filter controls, view toggles, pagination, and loading skeletons.
- **Task Tracking**: Create, edit, and delete tasks, monitor statuses (`Todo`, `In Progress`, `Done`), and flag overdue items.
- **Team Directory**: Add, update, and remove team members with dedicated modals and table/grid views.
- **Role-Based Authentication**: Protected routes supporting **Admin** and **Member** login flows with demo accounts.
- **Polished UI/UX**: Responsive sidebar and navbar layout, toast notifications, and confirmation modals for destructive actions and logout.

---

## Demo Accounts

You can sign in on the [login page](https://project-management-coral-nu.vercel.app/login) using either of the built-in demo roles:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `password123` |
| **Member** | `aarav@example.com` | `password123` |

---

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router v7
- **State Management**: Redux, React Redux, Redux Thunk
- **Styling & Icons**: Tailwind CSS v4, Lucide React
- **Charts & HTTP**: Recharts, Axios
- **Mock Backend**: `json-server` (`db.json`)
- **Deployment**: Vercel (`vercel.json` SPA rewrites)

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/dhiren3008/Project-Management.git
   cd Project-Management
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory (or copy `.env.example`):

   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

4. **Start the mock API server**

   In one terminal, run `json-server`:

   ```bash
   npm run server
   ```

   This serves `db.json` at `http://localhost:5000`.

5. **Start the development server**

   In another terminal, start Vite:

   ```bash
   npm run dev
   ```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run server` | Starts `json-server` using `db.json` on port `5000` |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the codebase |

---

## Project Structure

```text
├── public/                 # Static public assets
├── src/
│   ├── api/                # Axios client configuration
│   ├── assets/             # Images and SVG assets
│   ├── components/
│   │   ├── common/         # Shared UI (Modal, Pagination, StatCard, Toast, etc.)
│   │   ├── dashboard/      # Dashboard charts and health cards
│   │   ├── layout/         # Navbar, Sidebar, DashboardLayout, Logout modal
│   │   ├── projects/       # Project table, modals, and skeletons
│   │   ├── tasks/          # Task table, modals, and skeletons
│   │   └── team/           # Team table, modals, and skeletons
│   ├── pages/              # Route pages (Dashboard, Projects, Tasks, Team, Login)
│   ├── redux/              # Store, action types, actions, and reducers
│   ├── utils/              # Date, pagination, validation, and toast helpers
│   ├── App.jsx             # App routes and providers
│   └── main.jsx            # Application entry point
├── db.json                 # Mock database for json-server
├── vercel.json             # Vercel SPA rewrite configuration
└── vite.config.js          # Vite & Tailwind CSS configuration
```
