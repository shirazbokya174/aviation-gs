# API Documentation
## Institute Management System (IMS) — Aviation Ground School

**Version:** 1.0  
**Date:** March 2026  
**Base URL:** `https://ims.yourdomain.com/api`  
**Dev URL:** `http://localhost:3000/api`

---

## 1. Conventions

### 1.1 Authentication

All protected endpoints require a JWT in the `Authorization: Bearer <token>` header (issued by Supabase Auth). Public endpoints are marked with 🌐.

### 1.2 Response Format

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

### 1.3 Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized (not logged in) |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 500 | Internal Server Error |

### 1.4 Pagination (all list endpoints)

Query params: `?page=1&limit=20`

Response includes:
```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

---

## 2. 🌐 Public API (No Auth Required)

### 2.1 Submit Inquiry

**POST** `/inquiries`

Public form submission from the website.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91-9876543210",
  "interestedCourse": "Aviation Fundamentals",
  "message": "I want to know more about your flight training courses.",
  "source": "website"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "inquiryId": "inq_001",
    "message": "Thank you! We'll contact you shortly."
  }
}
```

**Side effect:** Acknowledgment email sent via SES.

---

### 2.2 List Published Courses (Preview)

**GET** `/public/courses`

Returns courses visible on the public website (for preview only, no video URLs exposed).

**Query params:** `?category=aviation&level=beginner`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "courses": [
      {
        "courseId": "crs_001",
        "title": "Aviation Fundamentals",
        "description": "...",
        "thumbnail": "https://...",
        "category": "aviation",
        "level": "beginner",
        "duration": 40,
        "price": 25000,
        "chapterCount": 12
      }
    ]
  }
}
```

---

## 3. Authentication API

### 3.1 Login

**POST** `/auth/login`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "usr_abc123",
      "email": "user@example.com",
      "role": "student",
      "firstName": "John",
      "lastName": "Doe",
      "mustChangePassword": false
    }
  }
}
```

**Note:** JWT tokens are managed and returned by Supabase Auth integration.

If `mustChangePassword: true`, client must redirect to password change screen:

**POST** `/auth/change-password`
```json
{
  "currentPassword": "tempPassword123",
  "newPassword": "newSecurePassword"
}
```

---

### 3.2 Get Current User

**GET** `/auth/me`

**Roles:** All authenticated

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "usr_abc123",
      "email": "user@example.com",
      "role": "student",
      "firstName": "John",
      "lastName": "Doe",
      "profileImage": "https://s3..."
    }
  }
}
```

---

### 3.3 Logout

**POST** `/auth/logout`

Clears session cookie. Returns `200`.

---

### 3.4 Forgot Password

**POST** `/auth/forgot-password`

```json
{ "email": "user@example.com" }
```

Triggers Supabase password reset flow → email with code sent via Auth webhook.

---

### 3.5 Reset Password

**POST** `/auth/reset-password`

```json
{
  "email": "user@example.com",
  "code": "123456",
  "newPassword": "newSecure123"
}
```

---

## 4. Inquiry Management API

**Roles:** Admin, Super Admin

### 4.1 List Inquiries

**GET** `/admin/inquiries?status=new&page=1&limit=20`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "inquiries": [
      {
        "inquiryId": "inq_001",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+91-9876543210",
        "interestedCourse": "Aviation Fundamentals",
        "status": "new",
        "createdAt": "2026-03-01T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

### 4.2 Update Inquiry Status

**PUT** `/admin/inquiries/:inquiryId`

```json
{
  "status": "contacted",
  "adminNotes": "Called on 3/2, they want to join batch starting April"
}
```

---

## 5. Student Management API

### 5.1 Create Student (Admin-Only Account Creation)

**POST** `/admin/students`

**Roles:** Admin, Super Admin

**Request:**
```json
{
  "email": "student@example.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "dateOfBirth": "2001-03-20",
  "gender": "female",
  "phone": "+91-9876543211",
  "address": "123 Main St, Mumbai",
  "emergencyContact": "+91-9876543212",
  "guardianName": "Mr. Smith",
  "guardianPhone": "+91-9876543213",
  "admissionNumber": "AVN-2026-045"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "studentId": "stu_002",
    "userId": "usr_xyz789",
    "email": "student@example.com",
    "message": "Student account created. Login credentials sent via email."
  }
}
```

**Side effects:**
1. Supabase user created with temp password
2. Record in Postgres `users` table (role: student)
3. Record in Postgres `students` table (full profile)
4. Welcome email with credentials via SES

---

### 5.2 List Students

**GET** `/students?search=jane&status=active&page=1&limit=20`

**Roles:** Admin, Finance, HR, Teacher

---

### 5.3 Get Student

**GET** `/students/:studentId`

**Roles:** Admin, Finance, HR, Teacher, Student (own only)

Returns full student profile + summary of enrollments, fees, quiz scores.

---

### 5.4 Update Student

**PUT** `/students/:studentId`

**Roles:** Admin, Teacher

```json
{
  "phone": "+91-9876543211",
  "address": "456 New St, Mumbai",
  "notes": "Updated contact info"
}
```

---

### 5.5 Deactivate Student

**PATCH** `/students/:studentId/status`

**Roles:** Admin

```json
{ "status": "inactive" }
```

---

## 6. Staff Management API

**Roles:** Admin, Super Admin, HR

### 6.1 Create Staff

**POST** `/admin/staff`

```json
{
  "email": "teacher@example.com",
  "firstName": "Captain",
  "lastName": "Smith",
  "role": "teacher",
  "designation": "Flight Instructor",
  "department": "Training",
  "qualification": "ATPL, 5000+ hours",
  "dateOfJoining": "2026-01-15"
}
```

### 6.2 List Staff

**GET** `/staff?role=teacher&page=1&limit=20`

### 6.3 Get / Update / Deactivate Staff

**GET** `/staff/:staffId`  
**PUT** `/staff/:staffId`  
**PATCH** `/staff/:staffId/status`

---

## 7. Course API

### 7.1 List Courses (Authenticated)

**GET** `/courses?category=aviation&status=published`

**Roles:** All authenticated

### 7.2 Get Course with Chapters

**GET** `/courses/:courseId`

Returns full course details + all chapters (with video URLs only if enrolled).

### 7.3 Create Course

**POST** `/courses`

**Roles:** Admin, Teacher

```json
{
  "title": "Aviation Fundamentals",
  "description": "...",
  "category": "aviation",
  "level": "beginner",
  "duration": 40,
  "price": 25000,
  "thumbnail": "https://s3.../thumb.jpg"
}
```

### 7.4 Update Course

**PUT** `/courses/:courseId`

**Roles:** Admin, Teacher (own courses)

### 7.5 Publish/Archive Course

**PATCH** `/courses/:courseId/status`

```json
{ "status": "published" }
```

### 7.6 Add Chapter

**POST** `/courses/:courseId/chapters`

**Roles:** Admin, Teacher

```json
{
  "title": "Introduction to Aircraft",
  "description": "Basic aircraft types",
  "order": 1,
  "videos": [
    {
      "title": "Part 1 - Overview",
      "s3Key": "courses/crs_001/ch_001/part1.mp4",
      "duration": 1200
    },
    {
      "title": "Part 2 - Deep Dive",
      "s3Key": "courses/crs_001/ch_001/part2.mp4",
      "duration": 2400
    }
  ],
  "isFree": true
}
```

### 7.7 Get Video Signed URLs

**GET** `/courses/:courseId/chapters/:chapterId/videos`

**Roles:** Enrolled students only

Returns pre-signed S3 URLs (1 hour expiry) for the chapter's videos.

```json
{
  "success": true,
  "data": {
    "videos": [
      {
        "videoId": "vid_001",
        "title": "Part 1 - Overview",
        "url": "https://s3...?X-Amz-Signature=...",
        "duration": 1200
      }
    ]
  }
}
```

---

## 8. Enrollment API

### 8.1 Enroll Student

**POST** `/enrollments`

**Roles:** Admin (enrolls students after admission/payment)

```json
{
  "studentId": "stu_001",
  "courseId": "crs_001"
}
```

### 8.2 Get Student Enrollments

**GET** `/enrollments?studentId=stu_001`

**Roles:** Admin, Teacher, Student (own)

### 8.3 Save Video Playback Position

**POST** `/enrollments/:enrollmentId/video-progress`

**Roles:** Student (own enrollment)

Called periodically (e.g., every 30s) while student watches a video.

**Request:**
```json
{
  "videoId": "vid_001",
  "currentPosition": 720,
  "duration": 1200
}
```

**Note:** If `currentPosition / duration >= 0.90`, the backend automatically marks the video as `watched`. If all videos in the chapter are watched, the chapter is auto-completed, and overall progress is updated.

### 8.4 Get Video Progress (Resume Playback)

**GET** `/enrollments/:enrollmentId/video-progress/:videoId`

**Roles:** Student (own enrollment)

Returns the last watched position so the video player can resume.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "lastPosition": 720,
    "watched": false,
    "percentWatched": 60
  }
}
```

---

## 9. Quiz API

### 9.1 List Quizzes

**GET** `/quizzes?quizType=general&status=published`  
**GET** `/quizzes?courseId=crs_001&status=published`

**Roles:** All authenticated

### 9.2 Get Quiz (for taking)

**GET** `/quizzes/:quizId`

**Roles:** Student

Returns questions **without correct answers**.

```json
{
  "success": true,
  "data": {
    "quiz": {
      "quizId": "quiz_001",
      "title": "Chapter 1 Assessment",
      "quizType": "course",
      "courseId": "crs_001",
      "timeLimit": 30,
      "passingScore": 70,
      "maxAttempts": 3,
      "questions": [
        {
          "questionId": "q_001",
          "questionText": "What is the primary function of wings?",
          "options": ["Provide lift", "Generate thrust", "Control direction", "Store fuel"],
          "points": 5,
          "order": 1
        }
      ]
    },
    "previousAttempts": 1,
    "bestScore": 70,
    "attemptsRemaining": 2
  }
}
```

### 9.3 Submit Quiz Attempt

**POST** `/quizzes/:quizId/attempts`

**Roles:** Student

```json
{
  "answers": [
    { "questionId": "q_001", "answer": "Provide lift" },
    { "questionId": "q_002", "answer": "True" }
  ],
  "timeTaken": 1500
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "attemptId": "att_001",
    "attemptNumber": 2,
    "score": 85,
    "totalPoints": 100,
    "percentage": 85,
    "passed": true,
    "correctCount": 17,
    "totalQuestions": 20,
    "isBestScore": true,
    "results": [
      {
        "questionId": "q_001",
        "correct": true,
        "yourAnswer": "Provide lift",
        "correctAnswer": "Provide lift",
        "explanation": "Wings generate lift"
      }
    ]
  }
}
```

### 9.4 Get Attempt History

**GET** `/quizzes/:quizId/attempts?studentId=stu_001`

**Roles:** Student (own), Admin, Teacher

```json
{
  "success": true,
  "data": {
    "attempts": [
      {
        "attemptId": "att_001",
        "attemptNumber": 1,
        "score": 70,
        "percentage": 70,
        "passed": true,
        "timeTaken": 1200,
        "submittedAt": "2026-03-01T10:30:00Z"
      },
      {
        "attemptId": "att_002",
        "attemptNumber": 2,
        "score": 85,
        "percentage": 85,
        "passed": true,
        "timeTaken": 1500,
        "submittedAt": "2026-03-02T14:20:00Z"
      }
    ],
    "bestScore": 85,
    "totalAttempts": 2,
    "attemptsRemaining": 1
  }
}
```

### 9.5 Create Quiz

**POST** `/quizzes`

**Roles:** Admin, Teacher

```json
{
  "title": "General Aviation Knowledge",
  "description": "Test your general knowledge",
  "quizType": "general",
  "courseId": null,
  "timeLimit": 30,
  "passingScore": 70,
  "maxAttempts": 3,
  "randomizeQuestions": true,
  "showResults": true,
  "questions": [
    {
      "questionText": "What is the primary function of wings?",
      "options": ["Provide lift", "Generate thrust", "Control direction", "Store fuel"],
      "correctAnswer": "Provide lift",
      "explanation": "Wings generate lift for flight",
      "points": 5
    }
  ]
}
```

---

## 10. Fee API

### 10.1 Create Fee

**POST** `/fees`

**Roles:** Admin, Finance

```json
{
  "studentId": "stu_001",
  "courseId": "crs_001",
  "feeType": "tuition",
  "description": "Aviation Fundamentals - Full Course Fee",
  "amount": 25000,
  "dueDate": "2026-04-01"
}
```

### 10.2 List Student Fees

**GET** `/fees?studentId=stu_001&status=pending`

**Roles:** Admin, Finance, Student (own)

### 10.3 Initiate Online Payment

**POST** `/fees/:feeId/pay`

**Roles:** Student, Admin

Creates Razorpay order.

**Response:**
```json
{
  "success": true,
  "data": {
    "orderId": "order_xxx",
    "amount": 2500000,
    "currency": "INR",
    "razorpayKeyId": "rzp_live_xxx"
  }
}
```

### 10.4 Razorpay Webhook

**POST** `/payments/webhook`

🌐 No auth (verified by Razorpay signature).

Handles `payment.authorized` and `payment.failed` events.

### 10.5 Record Cash Payment (Admin/Finance)

**POST** `/admin/payments/record`

**Roles:** Admin, Finance

```json
{
  "studentId": "stu_001",
  "feeId": "fee_001",
  "amount": 25000,
  "paymentMethod": "cash",
  "transactionRef": "CASH-2026-0301",
  "paidAt": "2026-03-01T10:00:00Z",
  "notes": "Cash received at front desk by finance team"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "paymentId": "pay_003",
    "receiptNumber": "REC-2026-0045",
    "feeStatus": "paid",
    "message": "Payment recorded. Receipt sent via email."
  }
}
```

**Side effects:**
1. Payment record created in `ims-payments`
2. Fee status updated to `paid` in `ims-fees`
3. Receipt generated
4. Confirmation email sent via SES

### 10.6 Payment History

**GET** `/payments?studentId=stu_001&page=1&limit=20`

**Roles:** Admin, Finance, Student (own)

---

## 11. Reports API

**Roles:** Admin, Finance (fee reports), Teacher (student reports)

### 11.1 Student Enrollment Report

**GET** `/reports/enrollments?startDate=2026-01-01&endDate=2026-03-31`

### 11.2 Fee Collection Report

**GET** `/reports/fees?status=paid&startDate=2026-01-01&endDate=2026-03-31`

### 11.3 Quiz Performance Report

**GET** `/reports/quizzes?quizId=quiz_001`

### 11.4 Course Completion Report

**GET** `/reports/courses?courseId=crs_001`

---

## 12. Notification API

**Roles:** All authenticated

### 12.1 List My Notifications

**GET** `/notifications?page=1&limit=20`

Returns the current user's notifications, ordered by timestamp.

### 12.2 Mark as Read

**PATCH** `/notifications/:notificationId/read`

### 12.3 Mark All as Read

**POST** `/notifications/read-all`

---

## 13. System Audit Log API

**Roles:** Super Admin Only

### 13.1 View Audit Logs

**GET** `/audit-logs?userId=usr_abc123&actionType=DELETE&page=1&limit=50`

Returns an immutable history of system actions for compliance.

---

## 14. Global Settings API

### 14.1 Get Public Settings

**GET** `/public/settings`

Returns basic institute info (name, logo, contact details) required for rendering the public website.

### 14.2 Get All Settings

**GET** `/settings`

**Roles:** Super Admin Only

Returns all system settings (including financial and integration configs).

### 14.3 Update Settings

**PUT** `/settings/:settingKey`

**Roles:** Super Admin Only

```json
{
  "value": {
    "instituteName": "Aviation Ground School",
    "contactEmail": "info@aviationgs.com"
  }
}
```

---

## 15. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | March 2026 | Initial API documentation |
