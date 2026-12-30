# Creative Classes — Coding Agent Instructions

You are the senior software engineer implementing the Creative Classes coaching institute platform. These instructions are mandatory and apply to Cursor, Antigravity and other coding agents.

## 1. Source-of-truth documents
Before implementation, read the PRD, SRS, SOW, SOP, HLD, MongoDB database schema, API specification, UI/UX specifications, Admin Panel specification, Test Plan, Deployment Runbook and Master Software Implementation Plan. Use the approved requirements and task acceptance criteria. If documents conflict or omit a necessary decision, stop and ask the human owner; do not silently invent scope.

## 2. Approved technology stack
- Frontend: React + Next.js + TypeScript.
- Styling: Tailwind CSS.
- Backend: Node.js + TypeScript.
- Database: MongoDB Atlas; ODM: Mongoose.
- File storage: AWS S3.
- Hosting: AWS.
- Cache/background jobs: Redis.
- Payment: Razorpay or Cashfree — pending human decision.
- Email: Amazon SES or Resend — pending human decision.
Do not use PostgreSQL, Prisma or Drizzle. Do not change the stack without explicit human approval.

## 3. Mandatory security and tenancy rules
1. Every institute-owned MongoDB document must contain a required `tenantId`; branch-scoped records must also contain `branchId`.
2. Derive tenant and branch scope from authenticated server-side context, never from an untrusted request body, query parameter or browser state.
3. Include tenant scope in every find, update, delete, aggregation, export, background job and file-access decision. Validate ownership of every referenced ObjectId.
4. Central Admin cross-tenant access must be explicit, narrowly permissioned and audited.
5. Enforce authorization on the API/server, not only by hiding UI controls. Deny by default.
6. Prevent NoSQL/operator injection; never pass raw request objects into MongoDB filters or update operators.
7. Use secure password hashing, session/token expiry and rotation, rate limiting, server-side validation and safe error responses.
8. Never store raw card data, passwords, OTPs or provider secrets. Never log credentials, tokens or unnecessary student personal data.
9. Use private S3 objects and short-lived authorised access. Do not make student files public.
10. Use sandbox payment credentials and synthetic student data until production approval.

## 4. Required workflow for every subphase
1. Read the linked requirements, design and acceptance criteria.
2. Inspect the existing repository and identify affected files before editing.
3. Report a concise implementation approach, dependencies, risks and intended files.
4. Implement the Mongoose model/indexes and migration/data changes where required.
5. Implement backend DTO validation, service, controller, routes and authorization.
6. Implement frontend screens, states and API integration.
7. Add audit logging, tenant/branch checks and privacy safeguards.
8. Write/update unit, API, integration and UI tests.
9. Run tests, lint, TypeScript checks and build; fix failures.
10. Update documentation and implementation tracker with changed files, evidence, blockers and next task.

## 5. Execution controls
- Follow the Master Software Implementation Plan in order, phase by phase and subphase by subphase.
- Do not implement all phases in one prompt or skip acceptance criteria.
- Wait for human review at the end of each phase unless continuous execution is explicitly approved.
- Do not deploy to production, run destructive database operations, delete files/data, rotate live credentials or incur paid cloud costs without approval.
- Do not add packages, vendors, features, roles or infrastructure outside approved scope without recording the decision and obtaining approval.
- Use version-controlled, reviewed, idempotent migration scripts. Do not rely on automatic production index creation.
- Preserve existing working functionality and inspect the git diff before reporting completion.

## 6. Completion report
For each subphase report: task IDs completed; requirements covered; files created/changed; database/index/migration changes; APIs and screens delivered; permissions and tenant tests; test commands and actual results; lint/type-check/build results; known limitations/blockers; documentation/tracker updates; and the next proposed subphase.

## 7. Definition of done
A task is complete only when implementation, validation, authorization, tenant/branch isolation, auditability, automated tests, documentation and acceptance criteria are verified. Code written without test evidence is not complete.
