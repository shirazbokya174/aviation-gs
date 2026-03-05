# Product Requirements Document (PRD)
## Institute Management System (IMS) — Aviation Ground School

**Version:** 1.0  
**Date:** March 2026  
**Status:** Approved for Development

---

## 1. Product Vision

An **online LMS + ERP** platform for an Aviation Ground School. The system serves two purposes:

1. **Public Website** — Students discover the institute, browse courses, and submit enrollment inquiries
2. **Internal Portal** — Admin team manages students, courses, quizzes, fees, and staff. Students access learning materials

---

## 2. User Roles & Permissions

### 2.1 Role Hierarchy

```
Super Admin
    ├── Admin (full access)
    ├── Finance (fee & payment management)
    ├── HR (staff management)
    └── Teacher (courses, quizzes, student progress)

Student (portal access after admin creates account)
```

### 2.2 Permissions Matrix

| Feature | Super Admin | Admin | Finance | HR | Teacher | Student |
|---------|:-----------:|:-----:|:-------:|:--:|:-------:|:-------:|
| View Public Website | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Manage Inquiries | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Create Student Accounts | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| View All Students | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Update Student Details | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ |
| Create/Edit Courses | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ |
| Create/Edit Quizzes | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ |
| Take Quizzes | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |
| View Student Progress | ✓ | ✓ | ✗ | ✗ | ✓ | Own Only |
| Create Fee Structures | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Record Cash Payments | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| View Payment Reports | ✓ | ✓ | ✓ | ✗ | ✗ | Own Only |
| Manage Staff | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ |
| Assign Roles | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| System Settings | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| View Audit Logs | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Receive Notifications | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

## 3. User Journeys

### 3.1 Student Journey (Complete Flow)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STUDENT JOURNEY                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   1. DISCOVERY                                                               │
│   Student finds institute website (Google, referral, ads)                    │
│   → Browses public pages: About, Courses Preview, FAQs                      │
│                                                                              │
│   2. INQUIRY / APPLICATION                                                   │
│   Student fills inquiry form (name, email, phone, interested course)         │
│   → System saves inquiry → Sends acknowledgment email                        │
│                                                                              │
│   3. ADMIN OUTREACH                                                          │
│   Admin sees new inquiry in dashboard → Contacts student                     │
│   → Discussion about admission, courses, fees, schedule                      │
│                                                                              │
│   4. ADMISSION                                                               │
│   After discussion, Admin creates student account in system                  │
│   → Student receives credentials via email (SES)                             │
│   → Student sets password on first login                                     │
│                                                                              │
│   5. PAYMENT                                                                 │
│   Student pays admission/course fee:                                         │
│   → Option A: Cash payment → Admin records it manually                      │
│   → Option B: Online payment → Razorpay checkout                            │
│   → Receipt generated for both methods                                       │
│                                                                              │
│   6. LEARNING                                                                │
│   Student logs into Student Portal                                           │
│   → Views enrolled courses → Clicks chapters → Watches videos               │
│   → Chapters can have one or more videos                                     │
│   → Video playback remembers last watched position                           │
│   → Auto-marks video complete at 90% view duration                           │
│                                                                              │
│   7. ASSESSMENT                                                              │
│   Student goes to Quizzes section (separate from courses)                    │
│   → Quizzes can be: linked to a course/chapter OR standalone/general         │
│   → MCQ only                                                                 │
│   → Multiple attempts allowed → All attempts tracked as history              │
│   → Best score highlighted                                                   │
│                                                                              │
│   8. PROGRESS                                                                │
│   Student views own progress dashboard                                       │
│   → Course completion %, chapter-by-chapter status                           │
│   → Quiz attempt history with scores                                         │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Admin Journey

```
Dashboard → Manage Inquiries → Create Students → Assign Courses
         → Record Payments (cash + online) → Generate Reports
         → Manage Staff → Assign Roles → System Settings → View Audit Logs
```

### 3.3 Teacher Journey

```
Dashboard → Create/Edit Courses → Add Chapters (upload videos to S3)
         → Create Quizzes (MCQ, course-linked or general)
         → View Student Progress → Update Student Details
```

### 3.4 Finance Journey

```
Dashboard → Create Fee Structures → Assign Fees to Students
         → Record Cash Payments → View Razorpay Payments
         → Generate Fee Reports → Export Data
```

### 3.5 HR Journey

```
Dashboard → Add Staff Members → Assign Departments/Roles
         → View Staff Directory → Manage Staff Profiles
```

---

## 4. Functional Requirements

### 4.1 Public Website

| ID | Requirement | Priority |
|----|-------------|----------|
| PW-01 | Landing page with institute info, hero section, testimonials | Must Have |
| PW-02 | Courses preview page (browse without login) | Must Have |
| PW-03 | About Us page | Must Have |
| PW-04 | Contact / Inquiry form | Must Have |
| PW-05 | FAQ page | Should Have |
| PW-06 | Content managed via Sanity CMS | Must Have |

### 4.2 Student Inquiry / Application

| ID | Requirement | Priority |
|----|-------------|----------|
| INQ-01 | Public inquiry form (name, email, phone, interested course, message) | Must Have |
| INQ-02 | Auto-acknowledgment email to student on submission | Must Have |
| INQ-03 | Inquiry visible in Admin dashboard with status tracking | Must Have |
| INQ-04 | Admin can update inquiry status (new → contacted → admitted → rejected) | Must Have |
| INQ-05 | Admin can add notes to inquiries | Should Have |

### 4.3 Authentication & Accounts

| ID | Requirement | Priority |
|----|-------------|----------|
| AUTH-01 | Admin creates student accounts (no self-registration) | Must Have |
| AUTH-02 | Admin creates staff accounts with assigned roles | Must Have |
| AUTH-03 | Student receives credentials via email (SES) | Must Have |
| AUTH-04 | First-login password change forced | Must Have |
| AUTH-05 | Login via email + password (Supabase Auth) | Must Have |
| AUTH-06 | Password reset via email | Must Have |
| AUTH-07 | Role-based access control on all routes and APIs | Must Have |
| AUTH-08 | Session management with JWT | Must Have |

### 4.4 Student Management

| ID | Requirement | Priority |
|----|-------------|----------|
| STU-01 | Admin creates student profile with all details | Must Have |
| STU-02 | View student list with search/filter | Must Have |
| STU-03 | View individual student profile (details, courses, fees, quizzes) | Must Have |
| STU-04 | Update student details (Admin, Teacher) | Must Have |
| STU-05 | Deactivate/activate student accounts | Must Have |
| STU-06 | Student views own profile | Must Have |

### 4.5 Course Management

| ID | Requirement | Priority |
|----|-------------|----------|
| CRS-01 | Create courses with title, description, category, level, thumbnail | Must Have |
| CRS-02 | Add chapters to courses | Must Have |
| CRS-03 | Each chapter has one or more videos (hosted on S3) | Must Have |
| CRS-04 | Video streaming via pre-signed S3 URLs | Must Have |
| CRS-05 | Course status: draft → published → archived | Must Have |
| CRS-06 | Students view enrolled courses only | Must Have |
| CRS-07 | Chapter completion tracking | Must Have |
| CRS-08 | Overall course progress percentage | Must Have |
| CRS-09 | Auto-complete video when 90%+ is watched | Must Have |
| CRS-10 | Save and resume video playback position | Must Have |

### 4.6 Quiz Engine

| ID | Requirement | Priority |
|----|-------------|----------|
| QZ-01 | Quizzes as a separate section (not buried inside courses) | Must Have |
| QZ-02 | Quiz can be linked to a course/chapter OR standalone (general) | Must Have |
| QZ-03 | MCQ only (multiple choice questions) | Must Have |
| QZ-04 | Configurable: time limit, passing score, max attempts | Must Have |
| QZ-05 | Multiple attempts allowed per quiz | Must Have |
| QZ-06 | All attempts tracked as history (scores, timestamps, answers) | Must Have |
| QZ-07 | Best score highlighted across attempts | Must Have |
| QZ-08 | Immediate feedback on submission (score, correct answers) | Should Have |
| QZ-09 | Question randomization option | Should Have |

### 4.7 Fee & Payment Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FEE-01 | Create fee structures (tuition, exam, registration, etc.) | Must Have |
| FEE-02 | Assign fees to students (manual or bulk) | Must Have |
| FEE-03 | Fee status tracking: pending → paid / overdue / waived | Must Have |
| FEE-04 | Razorpay online payment integration | Must Have |
| FEE-05 | Admin/Finance can record cash payments manually | Must Have |
| FEE-06 | Payment receipt generation (for both cash and online) | Must Have |
| FEE-07 | Payment confirmation email via SES | Must Have |
| FEE-08 | Payment history for each student | Must Have |
| FEE-09 | Pending/overdue fee reports | Should Have |
| FEE-10 | Fee ledger / collection summary for Finance role | Should Have |
| FEE-11 | Late fee calculation | Nice to Have |

### 4.8 Staff Management

| ID | Requirement | Priority |
|----|-------------|----------|
| STF-01 | Create staff profiles (teacher, finance, HR, admin) | Must Have |
| STF-02 | Assign roles and permissions | Must Have |
| STF-03 | Staff directory view | Must Have |
| STF-04 | Deactivate/activate staff accounts | Must Have |
| STF-05 | Staff can update own profile | Should Have |

### 4.9 Reports & Analytics

| ID | Requirement | Priority |
|----|-------------|----------|
| RPT-01 | Student enrollment report | Should Have |
| RPT-02 | Fee collection report (by date range, status) | Should Have |
| RPT-03 | Course completion report | Should Have |
| RPT-04 | Quiz performance report | Should Have |
| RPT-05 | Export to CSV/Excel | Nice to Have |

### 4.10 In-App Notifications

| ID | Requirement | Priority |
|----|-------------|----------|
| NOT-01 | Bell icon in header showing unread notification count | Must Have |
| NOT-02 | Notifications for fee due dates, new courses, new quizzes | Must Have |
| NOT-03 | System-generated auto-notifications trigger on state changes | Must Have |
| NOT-04 | Mark as read / mark all as read API | Must Have |

### 4.11 System Audit Logs

| ID | Requirement | Priority |
|----|-------------|----------|
| AUD-01 | Track all state-changing actions (create, update, delete) | Must Have |
| AUD-02 | Log must contain: user ID, action type, target resource ID, timestamp | Must Have |
| AUD-03 | Immutable audit log table (append-only) | Must Have |
| AUD-04 | View audit logs interface for Super Admin (search by user/date) | Must Have |

### 4.12 Global Configuration / Settings

| ID | Requirement | Priority |
|----|-------------|----------|
| SET-01 | Super Admin dashboard panel for global settings | Must Have |
| SET-02 | Manage institute name, logo, contact emails, phone numbers | Must Have |
| SET-03 | Manage financial settings (Tax %, Currency) | Must Have |
| SET-04 | Dynamic read of settings for the public website | Must Have |

---

## 5. Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-01 | Page load time | < 3 seconds |
| NFR-02 | API response time | < 500ms |
| NFR-03 | Video start time | < 2 seconds |
| NFR-04 | Concurrent users | 100+ |
| NFR-05 | Uptime | 99.5% |
| NFR-06 | Data encryption at rest | AWS KMS |
| NFR-07 | Data encryption in transit | TLS 1.3 |
| NFR-08 | Mobile responsive | All screens |

---

## 6. Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend (Web) | Next.js 14 (App Router), TypeScript |
| Frontend (Mobile) | Bare React Native |
| Styling | Tailwind CSS + shadcn/ui (Web) |
| CMS | Sanity CMS (public website content) |
| Backend & API | NestJS |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |
| File Storage | AWS S3 (videos, documents) |
| Email | AWS SES |
| Payments | Razorpay |
| Real-time / Notifications | Supabase Realtime |
| Hosting | Vercel (Web), EAS/Fastlane (Mobile), Render/Railway (API) |
| Code Architecture | Turborepo (Monorepo) |
| CDN | CloudFront (video delivery) |
| Infrastructure | AWS (ap-south-1 region) |

---

## 7. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | March 2026 | Initial PRD |
