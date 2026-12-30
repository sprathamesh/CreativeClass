<div align="center">

# 🎓 Creative Classes

**Modern Multi-Tenant Coaching Institute Management & Learning Platform**  
*Dighi, Pune • Offline, Online Live & Hybrid Education*

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![AWS](https://img.shields.io/badge/AWS_S3_%26_Hosting-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white)](https://aws.amazon.com/)

![Creative Classes Hero Banner](assets/ppt/image-4-1.png)

</div>

---

## 📌 Overview

**Creative Classes** is a full-stack, multi-tenant coaching institute platform engineered to power **Offline Classroom, Online Live, and Hybrid** learning experiences for school students (Classes 8–10, State Board / CBSE / ICSE) and competitive exam aspirants (**Class 11–12 Science, IIT-JEE, NEET, and MHT-CET**).

This repository contains the complete **Master Documentation Pack**, **System Architecture**, **MongoDB/Mongoose Data Models**, **API Specifications**, **UI/UX Wireframes & Design System**, **Sales Proposal**, and **Phased Implementation Plan**.

---

## ✨ Platform Previews

### 🌐 Public Website & Course Catalog
A conversion-focused public website with dynamic announcement ticker CMS, course filtering by programme (`School 8–10`, `Class 11–12 Science`, `JEE`, `NEET`, `MHT-CET`, `Integrated`), enquiry capture, and student login.

![Explore Our Courses](assets/ppt/image-5-1.png)

---

### 🛡️ Admin Portal
Centralized institute operations with real-time KPI cards, enrollment growth analytics, live **Website Announcement Ticker CMS**, batch & admissions management, fees, payments, attendance, exams, results, notifications, and careers.

![Admin Portal Overview](assets/ppt/image-6-1.png)

---

### 👨‍🏫 Teacher Portal
Purpose-built for faculty to manage assigned batches, mark interactive **Quick Attendance**, upload study materials & DPPs, assign homework, host live classes, publish recorded lectures, and track student performance reports.

![Teacher Portal My Batches](assets/ppt/image-7-1.png)

---

### 🎒 Student Portal
Unified student workspace showing attendance rate, active courses, upcoming exams, fee status with receipt downloads, next **Live Class** join card, weekly timetable, and subject-wise attendance progress bars.

![Student Portal Overview](assets/ppt/image-8-1.png)

---

## 🛠️ Approved Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React + Next.js + TypeScript** | SSR/SSG public website and interactive role-based portals |
| **Styling** | **Tailwind CSS** | Responsive, utility-first design system |
| **Backend** | **Node.js + TypeScript** | REST API, business logic, RBAC & tenant isolation |
| **Database** | **MongoDB Atlas + Mongoose ODM** | Multi-tenant document storage with strict schema validation |
| **Cache & Jobs** | **Redis** | Caching, rate limiting & background job processing |
| **File Storage** | **AWS S3** (private buckets) | Short-lived authorized access to study materials & receipts |
| **Cloud Hosting** | **AWS** | Scalable production infrastructure & deployment |
| **Payments** | **Razorpay / Cashfree** *(pending approval)* | Online fee collection & webhook reconciliation |
| **Email** | **Amazon SES / Resend** *(pending approval)* | Transactional notifications, receipts & alerts |

> **Note:** Approved database stack (updated 26 December 2026) is **MongoDB Atlas with Mongoose**. Legacy PostgreSQL design files are archived solely for reference under `06 - ERD and Database Schema/archive - legacy PostgreSQL/`.

---

## 🔐 Security & Multi-Tenancy Architecture

- **Strict Tenant & Branch Isolation:** Every institute-owned MongoDB document carries a required `tenantId`; branch-scoped records also include `branchId`.
- **Server-Side Scope Derivation:** Tenant and branch context is derived strictly from authenticated server-side sessions—never from untrusted request bodies, query params, or browser state.
- **Deny-by-Default Authorization:** Role-based access control (RBAC) enforced on every API route, aggregation, export, background job, and file-access decision.
- **NoSQL Injection Prevention:** Strict DTO validation; raw request payloads are never passed directly into MongoDB filters or update operators.
- **Private Asset Delivery:** Student files and receipts remain private in AWS S3 and are served only via short-lived, authorized URLs.
- **Auditability & Data Safety:** Central Admin cross-tenant actions are explicitly permissioned and audited. Sandbox payment credentials and synthetic data are used prior to production approval.

---

## 🧩 Wireframes Gallery

Low-fidelity structural wireframes included in the master design pack:

| Public Home | Course Admission |
| :---: | :---: |
| ![Public Home Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_public_home.png) | ![Course Admission Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_course_admission.png) |

| Admin Dashboard | Teacher Dashboard |
| :---: | :---: |
| ![Admin Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_admin_dashboard.png) | ![Teacher Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_teacher_dashboard.png) |

| Student Dashboard | Student Mobile View |
| :---: | :---: |
| ![Student Dashboard Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_student_dashboard.png) | ![Student Mobile Wireframe](Creative_Classes_Master_Pack_Rebuild/08%20-%20UI%20UX%20Wireframes%20and%20Design%20System/wireframe_student_mobile.png) |

---

## 📂 Repository Structure

```text
CreativeClass/
├── assets/
│   └── ppt/                                         # Extracted UI preview visuals from the Sales Proposal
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

---

## 🚀 Implementation Governance

All development follows the phased roadmap in `Creative_Classes_Master_Pack_Rebuild/13 - Master Implementation Plan/` and the mandatory engineering standards in [`AGENT_INSTRUCTIONS.md`](Creative_Classes_Master_Pack_Rebuild/AGENT_INSTRUCTIONS.md):

1. Review linked PRD, SRS, HLD, MongoDB schema, API, and UI/UX specs before each phase.
2. Implement Mongoose models, indexes, and idempotent migrations.
3. Build validated backend DTOs, services, controllers, routes, and RBAC checks.
4. Integrate responsive frontend screens and states.
5. Enforce audit logging, tenant/branch isolation, and automated test coverage.
6. Verify tests, lint, TypeScript checks, and production build before advancing.

---

<div align="center">

**Creative Classes — Building Strong Foundations. Creating Bright Futures.**

</div>
