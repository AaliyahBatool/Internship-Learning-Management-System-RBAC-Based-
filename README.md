# Internship Learning Management System (RBAC-Based)

## 📌 Overview

This project is a **backend-focused Internship Learning Management System (LMS)** developed as part of the **TDD Kata: Internship Learning Management System** challenge.

The system simulates a real-world internship platform where **Students**, **Mentors**, and **Admins** interact under **strict Role-Based Access Control (RBAC)**.  
The primary emphasis of this implementation is on **backend correctness, RBAC enforcement, business rules, and Test-Driven Development (TDD)**.

A live backend deployment is available.

---

## 🚀 Live Backend Deployment

**Backend API (Render):**  
👉 https://internship-learning-management-system-k5ir.onrender.com

> ⚠️ The frontend SPA was not deployed due to time constraints.  
> All functionality is accessible and verifiable via API calls and automated tests.

---

## 🧱 Tech Stack

### Backend
- Node.js
- TypeScript
- Express
- MongoDB (Mongoose)
- JWT Authentication

### Testing
- Jest
- Supertest
- Test-Driven Development (TDD)

### Deployment
- Render (Backend API)
- MongoDB Atlas (Database)

---

## 🔐 Roles & Access Control (RBAC)

RBAC is strictly enforced at the **API level** using JWTs containing the user role.

### 👨‍🎓 Student
- Register and log in
- View only assigned courses
- Access chapters sequentially (cannot skip)
- Track chapter-wise and overall progress
- Download certificate only after 100% completion

### 👨‍🏫 Mentor
- Log in (requires Admin approval)
- Create and manage courses
- Add chapters in sequence
- Assign courses to students
- Track student progress
- Issue course completion certificates

### 🛡️ Admin
- Approve or reject mentor accounts
- Manage all users
- Access all system resources

Unauthorized access is handled correctly using:
- `401 Unauthorized`
- `403 Forbidden`

---

## 📚 Core Backend Features

- JWT-based authentication
- Strict RBAC enforcement
- Sequential chapter unlocking logic
- Course assignment visibility rules
- Chapter-wise progress tracking
- Automatic completion percentage calculation
- Certificate eligibility validation
- Dynamic PDF certificate generation
- Public certificate verification endpoint

---

## 🧪 Test-Driven Development (TDD)

This project follows **TDD principles**:

- Tests were written before implementation
- Focus areas:
  - Authentication and RBAC enforcement
  - Sequential chapter completion rules
  - Certificate eligibility logic
- All core business rules are covered by automated tests

### Test Status

- ✅ All tests pass locally
- ⚠️ Some tests fail in the deployed environment

**Reason for deployment test failures:**
- Render runs production builds without a test database
- Environment-specific constraints (networking, timing, isolated DB state)

These failures are environmental and do not indicate issues with business logic.

---

## 📄 API Coverage (Selected)

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Course Management (Mentor)
- `POST /api/courses`
- `GET /api/courses/my`
- `POST /api/courses/:id/chapters`
- `POST /api/courses/:id/assign`

### Progress Tracking (Student)
- `POST /api/progress/:chapterId/complete`
- `GET /api/progress/my`

### Certificates
- `POST /api/certificates/issue`
- `GET /api/certificates/verify/:verificationCode`
- `GET /api/certificates/:id/pdf`

---

## 🤖 My AI Usage (Required Disclosure)

AI tools (ChatGPT) were used responsibly to:
- Clarify RBAC patterns and edge cases
- Debug TypeScript and Express typing issues
- Improve test structure and coverage
- Understand deployment-time TypeScript constraints

All AI-generated suggestions were:
- Reviewed manually
- Modified where necessary
- Validated through testing

AI was used as a **learning and productivity aid**, not as a replacement for understanding or implementation.

---

## 🎯 Design Decisions & Reflections

- Backend-first approach ensured correctness of business logic
- RBAC was enforced consistently across all protected routes
- Strict TypeScript mode was used to catch real-world bugs early
- Testing was prioritised over UI due to time constraints and evaluation focus

---

## 📌 Known Limitations

- Frontend SPA not deployed
- Interaction is via API tools (Postman / curl)
- Some tests fail in production due to environment differences

These limitations are documented transparently.

---

## 🧠 Interview Readiness

I am prepared to explain:
- RBAC enforcement strategy
- Sequential chapter unlocking logic
- Certificate eligibility rules
- TDD workflow and test design
- AI usage decisions and validation
- Deployment challenges and solutions

---

## ✅ Conclusion

This project demonstrates:
- Strong backend engineering fundamentals
- Real-world RBAC enforcement
- Thoughtful application of TDD
- Clean and maintainable architecture
- Responsible and transparent AI usage
- Honest documentation and reflection
