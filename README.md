# ⚡ CloudBlitz Enquiry Management System (CRM)

A fullstack **AI-Assisted Enquiry Management System** designed for high-performance lead processing, team task assignments, pipeline tracking, and role-based access control.

Built with **React 18, Vite, TypeScript, Tailwind CSS** (Frontend) and **Node.js, Express, TypeScript, MongoDB, Mongoose, Zod** (Backend).

---

## 📐 System Architecture Diagram

```mermaid
graph TD
    Client[Web Browser / React Frontend] -->|HTTPS / REST API| Nginx[Nginx Reverse Proxy / Port 80]
    Nginx -->|Static Assets| SPA[React Vite SPA]
    Nginx -->|API Calls /api/*| Backend[Express TS Backend / Port 5000]

    subgraph Backend Microservice
        Backend --> AuthMiddleware[JWT Auth & Role Check Middleware]
        AuthMiddleware --> AuthCtrl[Auth Controller]
        AuthMiddleware --> EnquiryCtrl[Enquiry Controller]
        AuthMiddleware --> UserCtrl[User Controller]
        
        AuthCtrl --> Zod[Zod Input Validation]
        EnquiryCtrl --> Zod
        UserCtrl --> Zod

        AuthCtrl --> Mongoose[Mongoose ODM]
        EnquiryCtrl --> Mongoose
        UserCtrl --> Mongoose
    end

    subgraph Data Layer
        Mongoose --> MongoDB[(MongoDB Instance / Port 27017)]
    end
```

---

## ✨ Features & Functional Epics

- **🔐 Authentication & Role Protection**:
  - Secure JWT authentication with bcryptjs password hashing.
  - Role-based authorization: **Admin** and **Staff** members.
  - Protected frontend routes and API endpoints.
  
- **📋 Enquiry Management**:
  - Full CRUD operations with Soft-Delete functionality.
  - Enquiry pipeline statuses: `New`, `In Progress`, `Closed`.
  - Staff assignment capabilities.
  - Instant filtering by pipeline status, keyword search across customer name/email/phone/message.
  
- **👥 User Management (Admin Only)**:
  - Add, edit, role assignment, and soft deletion of team staff accounts.
  
- **📚 Live API Documentation**:
  - Built-in Swagger OpenAPI UI available at `/api/docs`.

---

## 🔑 Default Credentials & Access

| Parameter | Value |
| :--- | :--- |
| **Frontend Web App** | `http://localhost:3000` (Local Dev) or `http://localhost:80` (Docker) |
| **Backend REST API** | `http://localhost:5000/api` |
| **Swagger API Docs** | `http://localhost:5000/api/docs` |
| **Default Admin Email** | `admin@cloudblitz.com` |
| **Default Admin Password** | `Admin@123456` |

---

## 🚀 Quick Start (Docker Compose)

The easiest way to run the complete stack (Frontend + Backend + MongoDB) is with Docker Compose:

```bash
# Clone repository and navigate to root directory
cd cloudblitz-enquiry-system

# Start all services with Docker Compose
docker-compose up --build -d
```

Access the CRM at `http://localhost` once the containers are healthy.

---

## 🛠️ Local Manual Development Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure Environment
cp .env.example .env

# Run development server with live reload
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run Vite dev server
npm run dev
```

The frontend application will be running at `http://localhost:3000`.

---

## 🧪 Testing

Run backend unit and integration test suite (Jest + Supertest):

```bash
cd backend
npm test
```

---

## 📂 Project Directory Structure

```
cloudblitz-enquiry-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controllers/     # Auth, Enquiry & User Controllers
│   │   ├── middlewares/     # JWT Auth, Zod Validation, Error Handler
│   │   ├── models/          # User & Enquiry Mongoose Models
│   │   ├── routes/          # API Route Definitions
│   │   ├── schemas/         # Zod Validation Schemas
│   │   ├── utils/           # Swagger / OpenAPI generator
│   │   ├── app.ts           # Express Application definition
│   │   └── server.ts        # Server entry & auto-seeder
│   ├── tests/               # Integration tests (Supertest + Jest)
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios API client functions
│   │   ├── components/      # Glassmorphic UI components (Navbar, Sidebar, Modals, Toast)
│   │   ├── context/         # AuthContext state management
│   │   ├── pages/           # Dashboard, Login, Register, UserManagement
│   │   ├── types/           # TypeScript definitions
│   │   ├── App.tsx          # Router configuration
│   │   └── main.tsx         # React root
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── tailwind.config.js
├── docker-compose.yml
├── .gitignore
├── README.md
└── LICENSE
```

---

## 🤖 AI-First Development Workflow

This codebase was developed following AI-assisted software engineering practices:
1. **Scaffolding & Architecture**: Domain modeling, Express routes, and React components constructed using prompt-assisted code generation.
2. **Refactoring & Type Safety**: Zod schema validation & TypeScript strict mode enforced across both client and server boundaries.
3. **Automated Documentation**: OpenAPI/Swagger schema generation and system architecture visualization.
