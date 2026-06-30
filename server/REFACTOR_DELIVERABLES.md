# Hospital Queue Management System — Refactor Deliverables

## 1. Unused Code Audit Report (Pre-Removal)

### Removed from AppModule (legacy audit/compliance platform)

| Module | Status | Reason |
|--------|--------|--------|
| `client/` | Unused | Client/audit entity management — not in hospital personas |
| `s3/` | Unused | File upload for audit evidence — not required |
| `lookup/` | Unused | Generic lookup tables — replaced by domain enums |
| `systemtemplate/` | Unused | Email templates for tenant onboarding |
| `notifications/` | Unused | Multi-channel notification system — replaced by queue WebSocket |
| `email/` | Unused | SMTP for OTP/onboarding — not required for hospital MVP |
| `otp/` | Unused | Tenant registration OTP flow |
| `cache/` | Unused | Already commented out |
| `project/` | Missing/broken | Referenced but never existed in repo |

### Core infrastructure trimmed (not deleted from disk yet)

| Component | Status | Reason |
|-----------|--------|--------|
| `core/outbox/` | Disconnected | Transactional outbox + Bull/RabbitMQ — over-engineered for 500–1000 patients/day |
| `core/dao/base-dao.ts` (Mongoose) | Superseded | Replaced by Prisma DAOs per module |
| `core/service/role.service.ts` | Superseded | Roles stored on User enum (SUPER_ADMIN, DOCTOR) |
| `core/guards/permissions.guards.ts` | Superseded | Replaced by `RolesGuard` |
| `core/guards/super-admin.guard.ts` | Unused | Never applied to routes |
| `core/bull-queue.module.ts` | Disconnected | Job queue not needed |
| `DatabaseModule` (Mongoose) | Superseded | Replaced by `PrismaModule` |

### Unused npm dependencies (candidates for removal)

- `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`
- `@nestjs/bull`, `bull`, `amqplib`
- `@nestjs/mongoose`, `mongoose`
- `docxtemplater`, `pizzip`
- `nodemailer`, `handlebars`
- `passport`, `passport-jwt` (JWT handled via `@nestjs/jwt` directly)

### Unused database collections (MongoDB — legacy)

All 13 Mongoose collections are superseded by PostgreSQL/Prisma models.

---

## 2. Refactored Prisma Schema

Location: `server/prisma/schema.prisma`

**Entities:** User, Department, Doctor, Patient, PatientVisit, TriageAssessment, DoctorQueue, QueueEntry, ConsultationNote, AuditLog

**Key constraints:**
- Token numbers are sequential per doctor per day (`@@unique([queueId, tokenNo])`)
- No queue position column — order derived from `tokenNo`
- One queue per doctor per day (`@@unique([doctorId, queueDate])`)

---

## 3. Database Migration Plan

### Step 1 — Environment

```env
DATABASE_URL=postgresql://user:password@localhost:5432/opd_queue
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-secret
PORT=3000
SEED_ADMIN_EMAIL=admin@hospital.local
SEED_ADMIN_PASSWORD=Admin@123
```

### Step 2 — Install & migrate

```bash
cd server
npm install
npx prisma generate
npx prisma migrate dev --name init_hospital_queue
npm run prisma:seed
```

### Step 3 — Data migration from MongoDB (if needed)

No automated migration script — legacy data is audit-platform specific. Start fresh with seed data.

### Step 4 — Production

```bash
npx prisma migrate deploy
npm run build
npm run start:prod
```

---

## 4. Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o| Doctor : "has"
    Department ||--o{ Doctor : "employs"
    Department ||--o{ PatientVisit : "assigned"
    Patient ||--o{ PatientVisit : "has"
    Doctor ||--o{ PatientVisit : "assigned"
    PatientVisit ||--o| TriageAssessment : "has"
    Department ||--o{ TriageAssessment : "recommends"
    Doctor ||--o{ DoctorQueue : "runs"
    DoctorQueue ||--o{ QueueEntry : "contains"
    PatientVisit ||--o{ QueueEntry : "queued"
    PatientVisit ||--o{ ConsultationNote : "has"
    Doctor ||--o{ ConsultationNote : "writes"
    User ||--o{ AuditLog : "performs"
```

---

## 5. Endpoint List

| Method | Path | Auth | Role |
|--------|------|------|------|
| POST | `/api/auth/login` | Public | — |
| POST | `/api/auth/logout` | JWT | Any |
| POST | `/api/auth/reset-password/:token` | Public | — |
| GET | `/api/users/profile` | JWT | Any |
| POST | `/api/departments` | JWT | SUPER_ADMIN |
| GET | `/api/departments` | JWT | SUPER_ADMIN |
| PATCH | `/api/departments/:id` | JWT | SUPER_ADMIN |
| POST | `/api/doctors` | JWT | SUPER_ADMIN |
| GET | `/api/doctors` | JWT | SUPER_ADMIN, DOCTOR |
| GET | `/api/doctors/statistics` | JWT | SUPER_ADMIN |
| GET | `/api/doctors/:id` | JWT | SUPER_ADMIN, DOCTOR |
| PATCH | `/api/doctors/:id` | JWT | SUPER_ADMIN |
| POST | `/api/patients/register` | Public | — |
| POST | `/api/triage/start` | Public | — |
| POST | `/api/triage/answer` | Public | — |
| POST | `/api/triage/complete` | Public | — |
| POST | `/api/queues/join` | Public | — |
| POST | `/api/queues/call-next` | JWT | DOCTOR |
| POST | `/api/queues/no-show` | JWT | DOCTOR |
| POST | `/api/queues/start-consultation` | JWT | DOCTOR |
| POST | `/api/queues/complete` | JWT | DOCTOR |
| GET | `/api/queues/doctor/:doctorId` | JWT | DOCTOR, SUPER_ADMIN |
| GET | `/api/display/live` | Public | — |

### WebSocket

| Namespace | Event | Payload |
|-----------|-------|---------|
| `/queue` | `QueueUpdated` | `{ doctorId, currentToken, nextTokens, queueCount }` |

Connect with query param `?doctorId=<uuid>` for doctor dashboard; join `display` room automatically.

---

## 6. Missing / Future Implementation List

| Item | Priority | Notes |
|------|----------|-------|
| Dashboard statistics API | Medium | Partial via `GET /doctors/statistics`; no dedicated dashboard aggregate |
| External LLM integration for triage | Low | Current triage is rule-based keyword matching |
| Consultation notes GET endpoint | Medium | Notes stored on complete; no dedicated read API |
| Audit log GET endpoint (admin) | Low | Service exists; no controller exposed |
| Password reset / forgot-password flow | Low | Reset endpoint exists; forgot-password email flow removed |
| Rate limiting on public endpoints | Medium | Recommended for kiosk/display |
| PostgreSQL connection in CI | Medium | Add test DB for e2e |
| Remove legacy Mongoose modules from disk | Low | Kept for reference; safe to delete |
| Prisma transaction wrapper for queue ops | Low | Individual ops are atomic; multi-step could use `$transaction` |

---

## 7. Final Architecture Summary

```
┌─────────────────────────────────────────────────────────────┐
│                     NestJS API (/api)                        │
├──────────────┬──────────────┬──────────────┬────────────────┤
│ SUPER_ADMIN  │    DOCTOR    │    PUBLIC    │   WebSocket    │
│ departments  │ queue ops    │ register     │ queue namespace│
│ doctors      │ consultation │ triage       │ QueueUpdated   │
│ statistics   │              │ display      │                │
├──────────────┴──────────────┴──────────────┴────────────────┤
│  Services → PrismaService → PostgreSQL                       │
│  Auth: JWT cookie + Redis token blacklist                      │
│  Guards: JwtAuthGuard + RolesGuard                             │
│  Middleware: RequestContext, AuthContext, Sanitize             │
└─────────────────────────────────────────────────────────────┘
```

**Design principles preserved:**
- Module / Controller / Service / DAO layering
- DTO validation via class-validator
- Global exception filters and logging middleware
- Cookie-based JWT authentication with Redis blacklist

**Design changes (intentional):**
- MongoDB → PostgreSQL + Prisma
- Multi-tenant RBAC → single-hospital role enum
- Complex notification/outbox → lightweight Socket.IO queue events
- Permission strings → role-based guards

---

## Patient Registration Flow

1. `POST /patients/register` → Patient + Visit (REGISTERED)
2. `POST /triage/start` → AI questions begin
3. `POST /triage/answer` (repeat) → store Q&A in TriageAssessment
4. `POST /triage/complete` → recommend department
5. `POST /queues/join` → assign lowest-load doctor, generate token
6. Response: token number, doctor name, department, room number

## Queue Rules (Implemented)

- Tokens are sequential integers (1, 2, 3…)
- No position field, no reordering
- No-show: mark NO_SHOW, create new entry at end with new token
- Call next: oldest WAITING by tokenNo → CALLED
- Complete: IN_PROGRESS → COMPLETED, update visit status
