# System Architecture Document (SAD)
## Institute Management System (IMS) — Aviation Ground School

**Version:** 2.0  
**Date:** March 2026  
**Status:** Approved for Development

---

## 1. Executive Summary

### 1.1 Purpose

This document defines the system architecture for the IMS — a combined LMS + ERP platform for an Aviation Ground School. It covers the public-facing institute website, student mobile application, and multi-role web admin dashboard.

### 1.2 Key Architectural Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Codebase | Turborepo (Monorepo) | Share types and Zod validation schemas across Web, Mobile, and API |
| Frontend (Web) | Next.js 14 (App Router) | SEO-optimized public website and internal React admin portal |
| Frontend (Mobile) | Bare React Native | Dedicated student app with custom DRM video player support |
| Backend API | NestJS | Centralized, enterprise-grade business logic and robust data validation |
| Database | Supabase (PostgreSQL) | Highly relational LMS data model requiring complex queries |
| Auth | Supabase Auth | Secure, JWT-based auth synced beautifully with Postgres RLS if needed |
| Media Storage | AWS S3 + CloudFront | Enterprise DRM video protection and global CDN delivery |
| CMS | Sanity | Public website content management (headless) |

---

## 2. High-Level Architecture

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                              PRESENTATION LAYER                                   │
│                                                                                   │
│  ┌──────────────────┐   ┌──────────────────────────────┐   ┌───────────────────┐  │
│  │  Public Website  │   │       Admin Dashboard        │   │   Student App     │  │
│  │  (Next.js Web)   │   │         (Next.js Web)        │   │(Bare React Native)│  │
│  └────────┬─────────┘   └──────────────┬───────────────┘   └─────────┬─────────┘  │
└───────────┼────────────────────────────┼─────────────────────────────┼────────────┘
            │                            │                             │
            ▼                            ▼                             ▼
┌───────────────────────────────────────────────────────────────────────────────────┐
│                               BACKEND API LAYER                                   │
│                                                                                   │
│                                 [ NestJS API ]                                    │
│  /inquiries/*    /auth/*      /students/*    /courses/*      /fees/*              │
│  /quizzes/*      /payments/*  /staff/*       /reports/*      /admin/*             │
│                                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────────────┐  │
│  │  Middleware: JWT Validation → Role Check (RBAC/Guards) → Input Validation   │  │
│  └─────────────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────┬──────────────────────────────────────────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          ▼                      ▼                      ▼
┌───────────────────┐  ┌────────────────┐  ┌──────────────────────────────┐
│   SUPABASE AUTH   │  │  SUPABASE DB   │  │                              │
│                   │  │ (PostgreSQL)   │  │   • Razorpay (Payments)      │
│   • JWT Auth      │  │                │  │   • Sanity CMS (Content)     │
│   • Session Mgmt  │  │  (Relational)  │  │                              │
└───────────────────┘  │                │  └──────────────────────────────┘
                       │                │  ┌──────────────────────────────┐
                       └────────────────┘  │        AWS SERVICES          │
                                           │                              │
                                           │  • S3 (Video Storage)        │
                                           │  • SES (Emails)              │
                                           │  • CloudFront (CDN)          │
                                           └──────────────────────────────┘
```

---

## 3. Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Monorepo** | Turborepo / pnpm | Code sharing (@ims/common) |
| **Frontend (Web)** | Next.js 14, Tailwind, shadcn/ui | Public site & Admin dashboard |
| **Frontend (Mobile)**| Bare React Native | Student iOS/Android App (DRM support) |
| **CMS** | Sanity | Public website content |
| **Backend** | NestJS, Prisma | REST API, core business logic |
| **Database** | Supabase (PostgreSQL) | Relational SQL database |
| **Auth** | Supabase Auth | Session and user identity |
| **File Storage** | AWS S3 | Videos, PDFs |
| **CDN** | AWS CloudFront | DRM video delivery |
| **Emails** | AWS SES | Transactional notifications |
| **Payments** | Razorpay | Indian payment gateway |
| **Hosting** | Vercel (Web), Render (API), EAS (Mobile)| Deployment platform |

---

## 4. Data Flow Architecture

### 4.1 Student Inquiry Flow

```
1. Visitor browses public Next.js website (Sanity-powered content).
2. Fills inquiry form (name, email, phone, interested course).
3. Next.js app sends POST request to NestJS `/inquiries` endpoint.
4. NestJS saves record via Prisma to `inquiries` table in Supabase.
5. NestJS triggers AWS SES to send an auto-acknowledgment email.
```

### 4.2 Student Account Creation (Admin-Only)

```
1. Admin decides to admit a student.
2. Admin submits student details on the Next.js Admin portal.
3. Next.js calls POST `/admin/students` on the NestJS API.
4. NestJS creates a user in Supabase Auth (generates UUID).
5. NestJS creates relational records in the `users` and `students` tables in Postgres using the Auth UUID.
6. Welcome email with temp password sent via AWS SES.
7. Student logs into the Mobile App → forced password change on first login.
```

### 4.3 Video Streaming Flow (DRM)

```
1. Student selects a chapter in the Mobile App.
2. Mobile App sends GET `/courses/:courseId/chapters/:chapterId/videos` to NestJS.
3. NestJS verifies enrollment in Postgres and generates short-lived signed URLs/tokens for AWS CloudFront.
4. Mobile App receives the token.
5. React Native video player uses the token to securely stream DRM video from CloudFront.
6. Mobile app reports video progress back to NestJS.
```

### 4.4 Quiz Taking Flow

```
1. Student opens Quizzes in Mobile App.
2. GET `/quizzes/:id` from NestJS (loads questions, strips correct answers).
3. Student answers MCQs and submits.
4. POST `/quizzes/:id/attempts` to NestJS.
5. NestJS scores the exam against correct answers stored in Postgres.
6. NestJS records the attempt and updates the student's highest score.
```

### 4.5 Payment Flow

```
1. Admin or Student initiates fee payment (e.g., POST `/fees/:id/pay`).
2. NestJS creates order in Razorpay and returns order ID.
3. Frontend handles Razorpay checkout.
4. Razorpay sends Webhook to NestJS `POST /payments/webhook`.
5. NestJS validates webhook signature, records transaction in Postgres, and updates fee status.
6. Receipt email sent via AWS SES.
```

---

## 5. Security Architecture

### 5.1 Authentication Flow

```
1. User logs in via Supabase Auth (Frontend SDK or via NestJS proxy).
2. JWT tokens (Access + Refresh) are stored securely (HTTP-only cookies for Web, secure storage for Mobile).
3. Every request to NestJS includes the JWT in the Authorization header.
4. NestJS Auth Guard validates the JWT with Supabase.
```

### 5.2 Authorization (RBAC)

```
Every secured NestJS route uses custom Guards:
1. Extract and validate JWT.
2. Fetch user role from the Postgres `users` table (or JWT custom claims).
3. Roles: SUPER_ADMIN, ADMIN, FINANCE, HR, TEACHER, STUDENT.
4. `@Roles('ADMIN', 'TEACHER')` decorates the endpoint.
5. Reject with 403 if unauthorized.
```

### 5.3 Data Security

| Layer | Implementation |
|-------|---------------|
| Data at Rest | Supabase Database Encryption (AES-256) |
| Data in Transit | TLS 1.3 on all API/app connections |
| Video Security | AWS CloudFront Signed URLs + DRM |
| Database Access | Prisma ORM prevents SQL injection |
| Secrets | Centralized environment variables injected via CI/CD |

---

## 6. Infrastructure & Deployment

### 6.1 Environments

| App | Platform | Deployment Trigger |
|:---|:---|:---|
| **Next.js Web** | Vercel | Push to `main` (Production) / PR (Preview) |
| **NestJS API** | Render / Railway / AWS ECS | Push to `main` via GitHub Action |
| **RN Mobile App** | EAS / Fastlane | Tag-triggered build to TestFlight / Play Console |
| **Supabase DB** | Supabase Cloud | Migrations managed via Prisma |

### 6.2 CI/CD Pipeline

```
GitHub Push ──► Turborepo Cache Checks
                ├──► Web tests + linting ──► Vercel Build
                ├──► API tests + linting ──► Render Build
                └──► Mobile tests + linting ──► Wait for release tag
```

---

## 7. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | March 2026 | Initial draft (AWS Serverless) |
| 2.0 | March 2026 | Switched to Turborepo, NestJS, Supabase Postgres, and Bare React Native |
