# User Manual
## Institute Management System (IMS) — Aviation Ground School

**Version:** 2.0  
**Date:** March 2026

---

## 1. Introduction

Welcome to the IMS User Manual. This guide covers how every user role interacts with the system in day-to-day operations.

### 1.1 System Requirements

| Requirement | Minimum |
|-------------|---------|
| Browser | Chrome, Firefox, Safari, Edge (latest) |
| Internet | Stable broadband |
| Screen | 1024×768 or higher (responsive on mobile) |

---

## 2. Roles Overview

| Role | Who | Access |
|------|-----|--------|
| **Super Admin** | System owner | Everything + system settings |
| **Admin** | Institute manager | Students, courses, fees, staff, inquiries |
| **Finance** | Accounts team | Fee management, payment recording, reports |
| **HR** | Human resources | Staff management |
| **Teacher** | Instructor | Courses, quizzes, student progress |
| **Student** | Learner | Courses, videos, quizzes, own progress/fees |

---

## 3. Public Website (No Login Required)

### 3.1 What Visitors See

- **Landing page** — Institute info, highlights, testimonials
- **Courses page** — Preview of available courses (title, description, level, price)
- **About Us** — Institute background, mission, team
- **Contact / Inquiry Form** — Apply or ask questions

### 3.2 Submitting an Inquiry

1. Go to the institute website
2. Click **"Apply Now"** or **"Contact Us"**
3. Fill in: Name, Email, Phone, Interested Course, Message
4. Click **"Submit"**
5. You'll receive an acknowledgment email
6. The institute team will contact you to discuss admission

> **Note:** There is no self-registration. Only the admin can create your account after the admission process.

---

## 4. Student Guide

### 4.1 Getting Your Account

1. After your admission is confirmed, the **Admin creates your account**
2. You receive an **email with your login credentials** (temporary password)
3. Go to the login page → enter email + temporary password
4. You'll be prompted to **set a new password**
5. After setting your password, you land on your **Student Dashboard**

### 4.2 Student Dashboard

Your dashboard shows:
- **Welcome message** with your name
- **Enrolled courses** with progress bars
- **Pending fees** (if any)
- **Recent quiz activity**

### 4.3 Viewing Courses

1. Click **"My Courses"** in the sidebar
2. See all courses you're enrolled in
3. Each course shows: title, progress %, chapter count

### 4.4 Watching Videos

1. Click on a course → see the list of chapters
2. Click on a chapter → see the videos in that chapter
3. Click **play** on a video
4. Use controls: play/pause, volume, fullscreen, speed
5. Your watch progress is saved. If you leave and return, the video resumes from where you left off.
6. When you watch 90% or more of a video, it is automatically marked as complete.
7. Once all videos in a chapter are complete, the chapter is marked done, and your course progress updates automatically.

### 4.5 Taking Quizzes

1. Click **"Quizzes"** in the sidebar (separate section)
2. See available quizzes — some linked to courses, some general
3. Click on a quiz → see details: time limit, passing score, attempts remaining
4. Click **"Start Quiz"**
5. Answer all MCQ questions
6. Click **"Submit"**
7. View your results: score, pass/fail, correct answers
8. If attempts remain, you can retake it

### 4.6 Viewing Quiz History

1. Go to **"Quizzes"**
2. Click on any quiz
3. See **"Attempt History"** tab:
   - All previous attempts with scores
   - Best score highlighted
   - Date and time of each attempt

### 4.7 Viewing Fees & Payments

1. Click **"Fees"** in the sidebar
2. See pending fees with amounts and due dates
3. For online payment: click **"Pay Now"** → Razorpay checkout opens
4. Complete payment via UPI / Card / Net Banking
5. Receipt sent to your email
6. Payment history shows all past payments (cash and online)

### 4.8 Profile Settings

1. Click your name (top-right) → **"Profile"**
2. View your details (most are read-only, set by admin)
3. Change your password
4. Update profile picture

---

## 5. Teacher Guide

### 5.1 Teacher Dashboard

Shows:
- Your assigned courses
- Recent student activity
- Quick stats (enrolled students, quiz attempts)

### 5.2 Creating a Course

1. Click **"Courses"** → **"Create Course"**
2. Fill in: Title, Description, Category, Level, Price, Thumbnail
3. Click **"Save as Draft"**
4. Course is created in draft mode

### 5.3 Adding Chapters

1. Open your course → click **"Add Chapter"**
2. Fill in: Title, Description, Order
3. Upload **one or more videos** for this chapter
4. Click **"Save"**
5. Repeat for all chapters

### 5.4 Publishing a Course

1. Open the course → ensure all chapters are added
2. Click **"Publish"**
3. Course is now visible to enrolled students

### 5.5 Creating Quizzes

1. Click **"Quizzes"** → **"Create Quiz"**
2. Choose type:
   - **Course Quiz** — link to a course/chapter
   - **General Quiz** — standalone assessment
3. Set: Title, Time Limit, Passing Score, Max Attempts
4. Add MCQ questions:
   - Question text
   - 4 options
   - Select correct answer
   - Add explanation (optional)
   - Set points
5. Click **"Save"** → then **"Publish"** when ready

### 5.6 Viewing Student Progress

1. Go to a course → click **"Students"** tab
2. See enrolled students with progress %
3. Click on a student → see chapter-by-chapter completion + quiz scores
4. Can also update student details if needed

---

## 6. Admin Guide

### 6.1 Admin Dashboard

Shows:
- Total students, staff, courses
- New inquiries count
- Revenue summary
- Recent activity

### 6.2 Managing Inquiries

1. Click **"Inquiries"** in the sidebar
2. See list with status: New / Contacted / Admitted / Rejected
3. Click on an inquiry → view details
4. Update status as you progress through the admission process
5. Add internal notes
6. When ready to admit → proceed to Student Creation

### 6.3 Creating a Student Account

1. Click **"Students"** → **"Add Student"**
2. Fill in all details:
   - Email, Name, DOB, Gender
   - Phone, Address
   - Guardian info, Emergency contact
   - Admission number
3. Click **"Create Student"**
   - Creates Supabase Auth account
   - Sends login credentials via email
   - Creates student profile in database

### 6.4 Enrolling a Student in a Course

1. Go to the student's profile
2. Click **"Enroll in Course"**
3. Select the course
4. Click **"Enroll"**

### 6.5 Recording a Cash Payment

1. Click **"Payments"** → **"Record Payment"**
2. Select student
3. Select the fee being paid
4. Enter:
   - Amount
   - Payment method: Cash / Cheque / Bank Transfer
   - Reference number (if applicable)
   - Date of payment
   - Notes
5. Click **"Record Payment"**
6. Receipt generated automatically + email sent to student

### 6.6 Managing Fees

1. Click **"Fees"** → **"Create Fee"**
2. Select student
3. Enter: Fee type, Description, Amount, Due Date
4. Click **"Create"**
5. Fee appears in student's pending fees

### 6.7 Managing Staff

1. Click **"Staff"** → **"Add Staff"**
2. Fill in: Email, Name, Role (Teacher/Finance/HR/Admin), Department, Designation
3. Click **"Create"**
4. Staff receives login credentials via email

### 6.8 Reports

1. Click **"Reports"**
2. Select report type:
   - Student Enrollment
   - Fee Collection (by date, status, method)
   - Course Completion
   - Quiz Performance
3. Apply filters
4. View or export data

### 6.9 System Audit Logs (Super Admin Only)

1. Click **"Audit Logs"**
2. View an immutable ledger of all system changes.
3. Search by User ID, Action Type (CREATE, UPDATE, DELETE), or Resource Type.
4. Useful for diagnosing who changed a fee or updated a student's grade.

### 6.10 Global Settings (Super Admin Only)

1. Click **"Settings"**
2. Manage basic institute info (Name, Contact Email, Phone, Logo).
3. Manage financial settings (Tax percentage, Currency).
4. Changes here automatically update the public website and invoice templates.

---

## 7. Finance Guide

### 7.1 Finance Dashboard

Shows:
- Total collections (today / week / month)
- Pending fees count
- Overdue fees
- Recent payments

### 7.2 Daily Workflow

1. **Record cash payments** received at the institute
2. **Review online payments** processed via Razorpay
3. **Track pending/overdue fees** and follow up
4. **Generate fee collection reports** for management

### 7.3 Creating Fee Structures

1. Click **"Fees"** → **"Create Fee"**
2. Select student(s)
3. Enter fee details: Type, Amount, Due Date
4. Click **"Create"**

---

## 8. HR Guide

### 8.1 HR Dashboard

Shows: Staff directory, total staff by role, recent additions

### 8.2 Managing Staff

1. Click **"Staff"** → view directory
2. **Add new staff**: Enter details, assign role
3. **Update staff**: Edit profile, department, designation
4. **Deactivate staff**: When staff leaves

---

## 9. Common Tasks

### 9.1 Reset Password

**Forgot your password:**
1. Click **"Forgot Password"** on login page
2. Enter your email
3. Check email for reset code
4. Enter code + new password

**Change your password (while logged in):**
1. Go to Profile → **"Change Password"**
2. Enter current password → enter new password
3. Click **"Update"**

### 9.3 In-App Notifications

1. Click the **Bell Icon** in the top navigation bar.
2. View pending notifications for fees, new courses, or graded quizzes.
3. Click a notification to go directly to that item.
4. Click **"Mark all as read"** to clear the notification badge.

### 9.2 Contact Support

If you face issues:
1. Contact the institute administrator
2. Email: support@yourinstitute.edu
3. Phone: [institute contact number]

---

## 10. Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't log in | Check email/password. Use "Forgot Password" if needed |
| First login asks for new password | This is expected. Set a new password |
| Video not playing | Check internet. Try a different browser |
| Quiz won't submit | Ensure all questions are answered. Check internet |
| Payment failed | Try again, or try a different payment method |
| Cash payment not showing | Ask admin to confirm they recorded it |
| Fee not visible | Contact admin to assign the fee |

---

## 11. FAQ

**Q: Can I register on my own?**
A: No. The admin creates your account after the admission process.

**Q: How do I pay fees?**
A: You can pay online (UPI/Card) through the portal, or pay cash at the institute (admin records it).

**Q: How many times can I take a quiz?**
A: Each quiz has a maximum attempts limit set by the teacher. Check the quiz details page.

**Q: Can I see my quiz history?**
A: Yes. Go to Quizzes → click on any quiz → "Attempt History" shows all your past attempts and scores.

**Q: Can I watch videos on my phone?**
A: Yes. Students can download our dedicated iOS or Android App to watch DRM-protected course videos on the go.

**Q: What if I forgot my password?**
A: Click "Forgot Password" on the login page. You'll receive a reset code via email.

---

## 12. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | March 2026 | Initial user manual |
| 2.0 | March 2026 | Updated architecture to Supabase and Mobile App |
