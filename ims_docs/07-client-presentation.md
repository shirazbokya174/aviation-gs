# Client Presentation Diagrams
## Institute Management System (IMS) — Aviation Ground School

This document contains high-level visual representations of the IMS architecture and user journeys, designed to be easily understood by stakeholders. These diagrams can be exported or presented directly to explain how the different systems interact.

---

## 1. High-Level Architecture (Infographic Style)

This diagram shows the main components of the system and how they connect.

```mermaid
flowchart TD
    %% Styling
    classDef frontend fill:#3b82f6,stroke:#1e3a8a,stroke-width:2px,color:#fff,rx:10px,ry:10px
    classDef backend fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff,rx:10px,ry:10px
    classDef database fill:#f59e0b,stroke:#b45309,stroke-width:2px,color:#fff,shape:cylinder
    classDef external fill:#8b5cf6,stroke:#4c1d95,stroke-width:2px,color:#fff,rx:10px,ry:10px

    %% Nodes
    A1[Public Website\nNext.js / Vercel]:::frontend
    A2[Admin/Staff Portal\nNext.js / Vercel]:::frontend
    A3[Student Mobile App\nReact Native / App Stores]:::frontend

    B[Central Node API\nNestJS / Render]:::backend

    C1[(Supabase PostgreSQL\nCourses, Fees, Students)]:::database
    C2[(Supabase Auth\nUser Identities & Security)]:::database

    D1[Sanity CMS\nMarketing Content]:::external
    D2[AWS S3 + CloudFront\nDRM Secure Video Hosting]:::external
    D3[Razorpay\nPayment Gateway]:::external

    %% Relationships
    A1 <-->|Public API Calls| B
    A1 <-->|Fetch Content Directly| D1
    
    A2 <-->|Secure Admin API| B
    
    A3 <-->|Secure Student API| B
    A3 <-->|Stream Encrypted Video| D2
    
    B <-->|Read/Write Data| C1
    B <-->|Verify Tokens| C2
    B <-->|Issue Signed Video Tokens| D2
    B <-->|Process/Verify Transactions| D3
    
    subgraph "User Applications (Frontend)"
        A1
        A2
        A3
    end

    subgraph "Core Infrastructure (Backend & DB)"
        B
        C1
        C2
    end
    
    subgraph "3rd Party Services"
        D1
        D2
        D3
    end
```

---

## 2. Student Journey Flowchart

This flowchart illustrates the happy-path for a student, from initial interest to taking a course.

```mermaid
sequenceDiagram
    participant Student
    participant Admin
    participant System as IMS Backend
    participant Payment as Razorpay

    Student->>System: Submits Inquiry on Public Website
    System-->>Admin: Alerts New Inquiry
    Admin->>Student: Contacts Student & Confirms Admission
    
    Note over Admin,System: Account Creation
    Admin->>System: Creates Student Profile in Dashboard
    System-->>Student: Sends Welcome Email with Temporary Password
    
    Student->>System: Logs in to Web Portal / Mobile App
    System-->>Student: Forces Password Reset
    Student->>System: Sets New Identity Password
    
    Note over Admin,Student: Fee Assignment & Payment
    Admin->>System: Assigns Tuition Fee to Student Profile
    Student->>System: Views Pending Fees
    Student->>System: Clicks "Pay Online"
    System->>Payment: Initiates Checkout
    Payment-->>Student: Displays Payment Gateway
    Student->>Payment: Completes Transaction (UPI/Card)
    Payment-->>System: Webhook Confirms Payment Success
    System-->>Student: Generates Receipt & Unlocks Course
    
    Note over Student,System: Learning Experience
    Student->>System: Opens Enrolled Course (Web or Mobile App)
    System-->>Student: Issues Secure Video Playback Token
    Student->>System: Watches Video & Submits Quizzes
    System-->>Student: Updates Progress & Scores
```

---

## 3. Data Sync & Monorepo Advantage

This chart explains the technical benefit of standardizing the codebase.

```mermaid
pie title "What the Monorepo Shares Between Systems"
    "TypeScript Interfaces (Data Shapes)" : 40
    "Zod Schemas (Validation Logic)" : 30
    "Constants (Enums, Status Codes)" : 20
    "Configuration & Tools" : 10
```

```mermaid
graph LR
    classDef default fill:#f9fafb,stroke:#d1d5db,stroke-width:2px,color:#111827
    classDef highlight fill:#ec4899,stroke:#9d174d,stroke-width:2px,color:#fff

    A[Shared Codebase\n'packages/common']:::highlight
    
    B[Web App\nValidation & Types]:::default
    C[Mobile App\nValidation & Types]:::default
    D[API Server\nValidation & Types]:::default
    
    A -->|Import| B
    A -->|Import| C
    A -->|Import| D
    
    %% Invisible link to add some text below
    A -.-> E[Benefit: A change made to a 'Course' definition instantly updates Web, Mobile, and API at the same time to prevent bugs.]
    style E fill:none,stroke:none,color:#4b5563
```
