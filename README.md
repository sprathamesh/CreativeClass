<div align="center">

<!-- Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:142B4A,55:1E3A5F,100:F47B35&height=210&section=header&text=Creative%20Classes&fontSize=58&fontColor=FFFFFF&fontAlignY=38&desc=Multi-Tenant%20Coaching%20Institute%20Management%20%26%20Learning%20Platform&descSize=17&descAlignY=62&animation=fadeIn" alt="Creative Classes Header" width="100%" />

<!-- Badges Row 1: Platform -->
<p>
  <img src="https://img.shields.io/badge/Dighi%2C%20Pune-142B4A?style=flat-square&logo=googlemaps&logoColor=F47B35" alt="Location" />
  <img src="https://img.shields.io/badge/Modes-Offline%20%7C%20Online%20Live%20%7C%20Hybrid-F47B35?style=flat-square" alt="Modes" />
  <img src="https://img.shields.io/badge/Architecture-Multi--Tenant%20RBAC-0EA5E9?style=flat-square" alt="Architecture" />
  <img src="https://img.shields.io/badge/Docs-13%20Master%20Modules-10B981?style=flat-square" alt="Documentation" />
</p>

<!-- Badges Row 2: Tech Stack -->
<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/AWS_S3-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS S3" />
</p>

<!-- Quick Navigation -->
<p>
  <a href="#-about-the-platform"><b>Overview</b></a> •
  <a href="#-platform-previews"><b>Platform Previews</b></a> •
  <a href="#-system-architecture"><b>Architecture</b></a> •
  <a href="#-technology-stack--skills"><b>Tech Stack</b></a> •
  <a href="#-security--multi-tenancy"><b>Security</b></a> •
  <a href="#-wireframes-gallery"><b>Wireframes</b></a> •
  <a href="#-documentation-pack"><b>Docs</b></a> •
  <a href="#-run-the-live-preview"><b>Run Preview</b></a>
</p>

<br />

<img src="assets/ppt/image-4-1.png" alt="Creative Classes Hero Banner" width="100%" />

</div>

---

## 🎯 About the Platform

**Creative Classes** is an enterprise-ready, **multi-tenant coaching institute management & learning platform** built for **Offline Classroom, Online Live, and Hybrid** education in **Dighi, Pune**.

It serves school students (**Classes 8–10 • State Board / CBSE / ICSE**) and competitive exam aspirants (**Class 11–12 Science • IIT-JEE • NEET • MHT-CET**) through four unified, role-based web portals—backed by a complete engineering documentation pack covering PRD, SRS, SOW, SOP, HLD, MongoDB schema, API specs, UI/UX wireframes, QA test plans, and AWS deployment runbooks.

<div align="center">

| 🌐 **4 Unified Portals** | 📚 **13 Master Spec Modules** | 🔐 **Strict Multi-Tenancy** | 🚀 **3 Learning Modes** |
| :---: | :---: | :---: | :---: |
| Public • Admin • Teacher • Student | PRD to Deployment Runbook | Server-Side `tenantId` & `branchId` | Offline • Online Live • Hybrid |

</div>

---

## ✨ Platform Previews

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌐 Public Website & Course Catalog</h3>
      <p>Conversion-focused landing page with running announcement ticker CMS, programme filtering (<code>School 8–10</code>, <code>Class 11–12 Science</code>, <code>JEE</code>, <code>NEET</code>, <code>MHT-CET</code>, <code>Integrated</code>), enquiry capture, and student login.</p>
      <img src="assets/ppt/image-5-1.png" alt="Explore Our Courses" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ Admin Portal</h3>
      <p>Centralized operations dashboard with real-time KPIs, enrollment growth analytics, live <b>Website Announcement Ticker CMS</b>, admissions pipeline, fees, payments, batches, exams, results, and careers.</p>
      <img src="assets/ppt/image-6-1.png" alt="Admin Portal Overview" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>👨‍🏫 Teacher Portal</h3>
      <p>Purpose-built faculty workspace for assigned batches, interactive <b>Quick Attendance Marker</b>, study materials & DPPs, homework tracking, live classes, recorded lectures, marks, and performance reports.</p>
      <img src="assets/ppt/image-7-1.png" alt="Teacher Portal My Batches" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h3>🎒 Student Portal</h3>
      <p>Unified learner dashboard featuring attendance rate, active courses, upcoming exams, fee status with receipt downloads, next <b>Live Class</b> join card, weekly timetable, and subject-wise progress bars.</p>
      <img src="assets/ppt/image-8-1.png" alt="Student Portal Overview" width="100%" />
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Clients["Role-Based Web Portals (Next.js + React + TS)"]
        P[Public Website]
        A[Admin Portal]
        T[Teacher Portal]
        S[Student Portal]
    end

    subgraph API["Backend API Layer (Node.js + TypeScript)"]
        GW[Auth, Rate Limiting & DTO Validation]
        RBAC[RBAC & Server-Side Tenant Scope]
        SVC[Domain Services & Audit Logging]
    end

    subgraph Data["Data, Cache & Cloud Services"]
        MDB[(MongoDB Atlas\nMongoose ODM)]
        RED[(Redis\nCache & Jobs)]
        S3[(AWS S3\nPrivate Bucket)]
        PAY[Razorpay / Cashfree\nPayments]
        MAIL[SES / Resend\nEmail Alerts]
    end

    Clients --> GW --> RBAC --> SVC
    SVC --> MDB
    SVC --> RED
    SVC --> S3
    SVC --> PAY
    SVC --> MAIL
```

---

## 🛠️ Technology Stack & Skills

| Category | Technologies & Capabilities |
| :--- | :--- |
| **Frontend & UI** | `React` `Next.js` `TypeScript` `Tailwind CSS` `Responsive Design` `Lucide Icons` `Component Architecture` |
| **Backend & API** | `Node.js` `TypeScript` `REST API Design` `DTO Validation` `RBAC Authorization` `Audit Logging` `Rate Limiting` |
| **Database** | `MongoDB Atlas` `Mongoose ODM` `Multi-Tenant Schema Design` `Indexing` `Idempotent Migrations` |
| **Cache & Async** | `Redis` `Background Jobs` `Caching Strategies` |
| **Cloud & Storage** | `AWS Hosting` `AWS S3 (Private Signed URLs)` `Deployment Runbooks` `Environment Governance` |
| **Integrations** | `Razorpay / Cashfree` *(pending approval)* • `Amazon SES / Resend` *(pending approval)* |
| **Engineering & QA** | `PRD/SRS/HLD/ERD Authoring` `API Contracts` `Test Plans & Checklists` `Git Workflow` |

> **Database Decision (26 Dec 2026):** The approved production database is **MongoDB Atlas with Mongoose ODM**. Legacy PostgreSQL design documents are retained only for historical reference inside `06 - ERD and Database Schema/archive - legacy PostgreSQL/`.

---

## 🔐 Security & Multi-Tenancy

Every line of production code follows the mandatory rules in [`AGENT_INSTRUCTIONS.md`](Creative_Classes_Master_Pack_Rebuild/AGENT_INSTRUCTIONS.md):

- **Strict Tenant & Branch Isolation** — Every institute-owned document requires `tenantId`; branch-scoped records also require `branchId`.
- **Zero-Trust Context** — Tenant and branch scope are derived exclusively from authenticated server-side sessions, never from client payloads or query params.
- **Deny-by-Default Authorization** — RBAC enforced across every API route, aggregation, export, background job, and file-access decision.
- **NoSQL Injection Defense** — Strict DTO validation; raw request objects are never passed directly into MongoDB filters or update operators.
- **Private Asset Security** — Student documents, DPPs, and fee receipts live in private **AWS S3** buckets with short-lived signed access.
- **Auditability & Safe Rollouts** — Cross-tenant Central Admin actions are explicitly permissioned and audited; sandbox credentials and synthetic data are used prior to production approval.

---

## 🧩 Wireframes Gallery

<details>
<summary><b>Click to expand all 6 low-fidelity UI/UX wireframes</b></summary>
<br />

| Public Home | Course Admission |
| :---: | :---: |
| ![Public Home Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_public_home.png) | ![Course Admission Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_course_admission.png) |

| Admin Dashboard | Teacher Dashboard |
| :---: | :---: |
| ![Admin Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_admin_dashboard.png) | ![Teacher Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_teacher_dashboard.png) |

| Student Dashboard | Student Mobile View |
| :---: | :---: |
| ![Student Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_student_dashboard.png) | ![Student Mobile Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_student_mobile.png) |

</details>

---

## 📚 Documentation Pack

<details>
<summary><b>Click to expand the full repository map</b></summary>
<br />

```text
CreativeClass/
├── assets/
│   └── ppt/                                         # Extracted high-res UI preview visuals from PPT
├── preview/                                         # Standalone Vite + React interactive UI preview
├── Creative Classes Platform Preview.jsx            # Source single-file preview component
├── Creative_Classes_Sales_Proposal.pptx             # Executive Sales Proposal deck
├── Creative_Classes_Infrastructure_Cost_Estimate_AWS.docx
├── Creative_Classes_Intermediate_Advanced_Packages.docx
└── Creative_Classes_Master_Pack_Rebuild/
    ├── AGENT_INSTRUCTIONS.md                        # Mandatory engineering & security rules
    ├── README.txt                                   # Documentation pack index
    ├── 01 - PRD/                                    # Product Requirements Document
    ├── 02 - SRS/                                    # Software Requirements Specification
    ├── 03 - SOW/                                    # Statement of Work
    ├── 04 - SOP/                                    # Standard Operating Procedures
    ├── 05 - HLD and Technical Architecture/         # High-Level Design & Architecture Plan
    ├── 06 - ERD and Database Schema/                # Active MongoDB schema & Mongoose starter models
    ├── 07 - API Specification/                      # REST API contracts & specifications
    ├── 08 - UI UX Wireframes and Design System/     # Design system docs & wireframe PNGs
    ├── 09 - Test Plan and Test Cases/               # QA checklist, test plan & tracker workbook
    ├── 10 - Deployment and Handover/                # Deployment runbook & handover checklist
    ├── 11 - Admin Panel Specification/              # Admin portal functional spec
    ├── 12 - Project Document Guide/                 # Guide to navigating the document pack
    └── 13 - Master Implementation Plan/             # Phased software implementation roadmap
```

</details>

---

## 💻 Run the Live Preview

An interactive React preview of all four portals (Public, Admin, Teacher, Student) is included in `preview/`:

```powershell
cd preview
npm install
npm run dev
```

Open **`http://localhost:5173/`** in your browser to explore the UI, switch between portals, test the announcement ticker CMS, and mark attendance.

---

## 🗺️ Implementation Governance

Development follows the phased roadmap in `Creative_Classes_Master_Pack_Rebuild/13 - Master Implementation Plan/`:

- [x] **Phase 0:** Master Documentation Pack (PRD, SRS, SOW, SOP, HLD, MongoDB Schema, API Spec, UI/UX Wireframes)
- [x] **Preview:** Interactive UI/UX Prototype (`preview/`) & Executive Sales Proposal
- [ ] **Phase 1:** Core Backend Setup, Auth, Tenant/Branch Isolation & Mongoose Models
- [ ] **Phase 2:** Public Website, Admissions, Batches & Admin Portal CMS
- [ ] **Phase 3:** Teacher & Student Portals (Attendance, Homework, Live Classes, Results)
- [ ] **Phase 4:** Fees, Payments Integration, Private S3 Assets & Email Notifications
- [ ] **Phase 5:** Automated QA, Security Hardening & AWS Production Deployment

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F47B35,50:1E3A5F,100:142B4A&height=110&section=footer&text=Building%20Strong%20Foundations.%20Creating%20Bright%20Futures.&fontSize=19&fontColor=FFFFFF&fontAlignY=70" alt="Creative Classes Footer" width="100%" />

**Made with ❤️ for Creative Classes, Dighi, Pune**

</div>
