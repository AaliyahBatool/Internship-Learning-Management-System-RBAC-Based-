# 📚 Internship Learning Management System (LMS)

This repository contains a **backend-driven Learning Management System (LMS)** built as part of an internship technical assignment.  
The project emphasizes **correct backend design, RBAC, Test-Driven Development (TDD), and data integrity**, with a minimal frontend to demonstrate integration.

---

## 🚀 Tech Stack

### Backend
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Role-Based Access Control (RBAC)
- Jest + Supertest (Integration Tests)

### Frontend
- React + TypeScript (Vite)
- Minimal UI (functional, not styled)
- Direct API integration (no mocks)

---

## 🎯 Core Features

### Authentication & Roles
- Roles: **Student**, **Mentor**, **Admin**
- JWT-based authentication
- Mentors require **Admin approval** before login
- RBAC enforced strictly on backend APIs

### Courses & Chapters
- Mentors can create courses
- Mentors can add chapters
- Chapters must be completed **sequentially**
- Sequencing enforced on backend (frontend not trusted)

### Course Assignment
- Mentors assign courses to students
- Duplicate assignments are prevented

### Student Progress
- Progress tracked **per chapter**
- Chapters cannot be skipped or re-completed
- Course completion derived from chapter completion

### Certificates
- Issued **manually by mentor** after 100% completion
- Certificates are **immutable**
- Versioned certificates (new course version → new certificate)
- Certificate PDF generation supported
- Public certificate verification via unique code

### Admin Capabilities
- View all users
- Approve mentor accounts

---

## 🧪 Testing (Important)

The project follows a **Test-Driven Development (TDD)** approach.

### Run tests
```bash
npm test -- --runInBand
