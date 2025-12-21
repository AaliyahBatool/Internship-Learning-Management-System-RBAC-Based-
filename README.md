📚 Internship Learning Management System (LMS)

This repository contains a backend-driven Learning Management System (LMS) built as part of an internship technical assignment.
The project focuses on correct backend design, role-based access control, testing discipline (TDD), and data integrity, with a minimal frontend to demonstrate integration.

🚀 Tech Stack
Backend

Node.js + Express

TypeScript

MongoDB + Mongoose

JWT Authentication

Role-Based Access Control (RBAC)

Jest + Supertest (Integration Tests)

Frontend

React + TypeScript (Vite)

Minimal UI (functional, not styled)

Direct API integration (no mocks)

🎯 Core Features
Authentication & Roles

Roles: Student, Mentor, Admin

JWT-based authentication

Mentors require Admin approval before login

RBAC enforced strictly on backend

Courses & Chapters

Mentors can create courses

Mentors can add chapters to courses

Chapters must be completed sequentially

Sequencing is enforced only on backend

Course Assignment

Mentors assign courses to students

Duplicate assignments are prevented

Student Progress

Progress tracked per chapter

Chapters cannot be skipped

Course completion is derived from chapter completion

Certificates

Mentors issue certificates only after 100% completion

Certificates are immutable

Versioned certificates (new course updates → new certificate version)

Certificate PDF generation supported

Public certificate verification via unique verification code

Admin Capabilities

View all users

Approve mentor accounts

🧪 Testing (Very Important)

The project follows a Test-Driven Development (TDD) approach.

Run tests
npm test -- --runInBand


⚠️ Tests must run serially because they share a real MongoDB instance.

Covered by tests

Authentication & RBAC

Course creation

Chapter sequencing

Course assignment

Progress tracking

Certificate issuance & versioning

Admin approval flows

🏗 Project Structure (Backend)
src/
 ├── modules/
 │   ├── auth/
 │   ├── users/
 │   ├── courses/
 │   ├── chapters/
 │   ├── assignments/
 │   ├── progress/
 │   ├── certificates/
 │   └── admin/
 ├── middleware/
 ├── config/
 └── server.ts

tests/

▶️ Running the Project Locally
1️⃣ Backend Setup
npm install


Create .env file in backend root:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/internship_lms
JWT_SECRET=your_secret_key


Run backend:

npm run dev

2️⃣ Frontend Setup
cd lms-frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173

🧑‍💻 Seeding Data (Required for Frontend Testing)

The frontend depends on real backend data.
To properly test dashboards, users and data must be seeded.

Step 1: Create Users
Admin (manual insert via Mongo shell)
use internship_lms

db.users.insertOne({
  name: "Admin User",
  email: "admin@test.com",
  password: "<bcrypt hash of password123>",
  role: "admin",
  isApproved: true,
  createdAt: new Date(),
  updatedAt: new Date()
})

Mentor (register normally)
POST /api/auth/register
{
  "name": "Mentor One",
  "email": "mentor@test.com",
  "password": "password123",
  "role": "mentor"
}


Approve mentor as admin:

PATCH /api/admin/mentors/:mentorId/approve

Student
POST /api/auth/register
{
  "name": "Student One",
  "email": "student@test.com",
  "password": "password123",
  "role": "student"
}

Step 2: Course Flow

Mentor creates a course

Mentor adds chapters

Mentor assigns course to student

Student completes chapters sequentially

Mentor issues certificate

Student downloads certificate PDF

Certificate can be publicly verified

All flows can be tested via Postman or frontend UI.

🌐 Deployment Status

❌ Backend not deployed yet

❌ MongoDB currently local (Mongo Shell)

⏳ MongoDB Atlas + cloud deployment planned next

Due to time constraints, priority was given to correct backend design, testing, and domain logic, rather than deployment.

🧠 Key Design Decisions

Backend-first enforcement (frontend is not trusted)

Sequential chapter logic enforced server-side

Certificates immutable to prevent forgery

Versioned certificates for course updates

Public verification to ensure authenticity

Tests run serially to avoid shared DB race conditions

Minimal frontend to demonstrate integration, not UI polish

✅ Quick Evaluation Guide

Evaluators can quickly verify by:

Running tests (npm test -- --runInBand)

Logging in as Admin → approving mentor

Mentor creating course & chapters

Assigning student

Student completing course

Mentor issuing certificate

Verifying certificate publicly

📌 Final Note

This project demonstrates:

Real-world backend architecture

Strong RBAC understanding

Proper testing discipline

Secure domain modeling

End-to-end feature ownership

📬 Future Improvements

Deploy backend and frontend

Move MongoDB to Atlas

Add UI polish

Add pagination and search

Improve error UX