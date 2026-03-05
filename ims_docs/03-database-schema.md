# Database Schema Documentation (Supabase PostgreSQL)
## Institute Management System (IMS) — Aviation Ground School

**Version:** 2.0  
**Date:** March 2026  
**Design:** Relational PostgreSQL Schema (Supabase)

---

## 1. Overview

The IMS uses a strict Relational Database in **Supabase PostgreSQL**. This architecture leverages Foreign Keys, ENUMs, and native constraints to ensure data integrity. Authentication links directly to the `auth.users` tables provided by Supabase.

---

## 2. Global Enums

```sql
CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'teacher', 'finance', 'hr', 'student');
CREATE TYPE account_status AS ENUM ('active', 'inactive', 'graduated');
CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE publish_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE fee_type AS ENUM ('tuition', 'exam', 'registration', 'library', 'other');
CREATE TYPE fee_status AS ENUM ('pending', 'paid', 'overdue', 'partially_paid', 'waived');
CREATE TYPE payment_status AS ENUM ('pending', 'success', 'failed');
CREATE TYPE payment_method AS ENUM ('razorpay', 'cash', 'cheque', 'bank_transfer');
```

---

## 3. Table Definitions

### 3.1 `users` (App Profile extension of auth.users)
Extends the auto-generated Supabase Auth UUID.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, FK (`auth.users.id`) | Primary key |
| `email` | `text` | UNIQUE, NOT NULL | Synced from auth.users |
| `role` | `user_role` | NOT NULL, Default 'student' | System role |
| `first_name` | `text` | NOT NULL | |
| `last_name` | `text` | NOT NULL | |
| `phone` | `text` | | |
| `status` | `account_status` | DEFAULT 'active' | |
| `created_at` | `timestamp` | DEFAULT now() | |

### 3.2 `students`
Student specific details.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, FK (`users.id`) | Links to users table |
| `date_of_birth` | `date` | | |
| `gender` | `text` | | |
| `address` | `text` | | |
| `emergency_contact`| `text` | | |
| `guardian_name` | `text` | | |
| `admission_number` | `text` | UNIQUE | E.g. AVN-2026-045 |
| `enrollment_date` | `date` | DEFAULT CURRENT_DATE | |

### 3.3 `staff`
Staff specific details (Admins, HR, Finance, Teachers).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, FK (`users.id`) | Links to users table |
| `designation` | `text` | | |
| `department` | `text` | | |
| `qualification` | `text` | | |
| `experience_years` | `int` | | |
| `date_of_joining` | `date` | | |

### 3.4 `courses`
Core curriculum packages.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `title` | `text` | NOT NULL | |
| `description` | `text` | | |
| `thumbnail_url` | `text` | | S3 URL |
| `category` | `text` | | |
| `level` | `course_level` | | |
| `duration_hours` | `int` | | |
| `price_inr` | `numeric(10,2)` | | |
| `instructor_id` | `uuid` | FK (`staff.id`) | |
| `status` | `publish_status`| DEFAULT 'draft' | |
| `created_at` | `timestamp` | DEFAULT now() | |

### 3.5 `chapters`
Modules within a course.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `course_id` | `uuid` | FK (`courses.id`) ON DELETE CASCADE | |
| `title` | `text` | NOT NULL | |
| `description` | `text` | | |
| `sort_order` | `int` | NOT NULL | Display order |
| `is_free_preview` | `boolean` | DEFAULT false | |

### 3.6 `videos`
Individual media endpoints for a chapter.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `chapter_id` | `uuid` | FK (`chapters.id`) ON DELETE CASCADE | |
| `title` | `text` | NOT NULL | |
| `s3_key` | `text` | NOT NULL | Used to build signed URLs |
| `duration_seconds`| `int` | NOT NULL | |
| `sort_order` | `int` | NOT NULL | |

### 3.7 `quizzes`
Exam configurations. Can be general or linked to a course/chapter.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `title` | `text` | NOT NULL | |
| `description` | `text` | | |
| `course_id` | `uuid`| FK (`courses.id`) | Optional |
| `chapter_id` | `uuid` | FK (`chapters.id`) | Optional |
| `time_limit_mins` | `int` | DEFAULT 0 | 0 = no limit |
| `passing_score` | `int` | DEFAULT 70 | Percentage |
| `max_attempts` | `int` | DEFAULT 0 | 0 = unlimited |
| `status` | `publish_status`| DEFAULT 'draft' | |

### 3.8 `questions`
Questions linked to a quiz.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `quiz_id` | `uuid` | FK (`quizzes.id`) ON DELETE CASCADE| |
| `question_text` | `text` | NOT NULL | |
| `options` | `jsonb` | NOT NULL | Array of possible answers |
| `correct_answer` | `text` | NOT NULL | Exact match to an option |
| `explanation` | `text` | | |
| `points` | `int` | DEFAULT 1 | |
| `sort_order` | `int` | NOT NULL | |

### 3.9 `attempts`
Student's execution history for quizzes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT uuid_generate_v4() | |
| `student_id` | `uuid` | FK (`students.id`) | |
| `quiz_id` | `uuid` | FK (`quizzes.id`) | |
| `attempt_number` | `int` | NOT NULL | |
| `score` | `numeric` | NOT NULL | |
| `percentage` | `numeric` | NOT NULL | |
| `passed` | `boolean` | NOT NULL | |
| `answers` | `jsonb` | NOT NULL | Snapshot of their selections |
| `completed_at` | `timestamp` | DEFAULT now() | |

### 3.10 `enrollments` & `video_progress`

**`enrollments`** (Links students to courses)
* `id` (uuid, PK)
* `student_id` (uuid, FK)
* `course_id` (uuid, FK)
* `status` (text) 
* `progress_percentage` (numeric)

**`video_progress`** (Granular status)
* `id` (uuid, PK)
* `enrollment_id` (uuid, FK)
* `video_id` (uuid, FK)
* `last_position_seconds` (int)
* `is_watched` (boolean)

### 3.11 `fees` & `payments`

**`fees`** (Invoices assigned to students)
* `id` (uuid, PK)
* `student_id` (uuid, FK)
* `course_id` (uuid, FK, null)
* `fee_type` (fee_type)
* `amount` (numeric)
* `due_date` (date)
* `status` (fee_status)

**`payments`** (Transactions executed)
* `id` (uuid, PK)
* `student_id` (uuid, FK)
* `fee_id` (uuid, FK)
* `amount` (numeric)
* `payment_method` (payment_method)
* `status` (payment_status)
* `razorpay_order_id` (text, null)
* `transaction_ref` (text, null)

---

## 4. Foreign Key Rules & Cascades
- Users deleting is restricted if they have enrollments.
- Deleting a Course CASCADE deletes dependent chapters and videos.
- Deleting a Quiz CASCADE deletes dependent questions.
