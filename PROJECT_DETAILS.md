# PH-Healthcare — Frontend Architecture & Technical Documentation

> **A modern, full-stack Telehealth & Clinic Management Frontend built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Base UI / Shadcn UI, and TanStack React Query.**

---

## 1. Project Overview

**PH-Healthcare** is a modern, responsive, and role-based digital healthcare web application. It connects patients with verified medical specialists, supports instant appointment scheduling with real-time video consultation links, facilitates automated bKash payments, offers an AI-powered symptom-to-doctor recommendation assistant, and provides specialized portals for **Patients**, **Doctors**, and **Administrators**.

### Key Value Propositions
- **For Patients**: Frictionless doctor discovery by specialty/fee/experience, interactive time-slot booking, bKash payment checkout, instant digital video consultation access, and prescription management.
- **For Doctors**: Streamlined onboarding and credential submission, flexible schedule generator (automated slot generation & publication), daily patient queue tracking, and prescription management.
- **For Administrators**: Verification and licensing review for onboarding doctors, comprehensive platform analytics, user role administration, and payment tracking.
- **AI Health Assistant**: Embedded floating assistant using vector embeddings to recommend relevant specialists based on patient-described symptoms.

---

## 2. Technology Stack & Key Dependencies

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router) | `16.3.4` | Server & Client Components, file-system routing, layouts |
| **UI Library** | [React](https://react.dev/) | `19.2.8` | Component model, React 19 hooks and compiler |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^4.0.0` | Modern CSS-first utility classes, `@theme inline`, OKLCH colors |
| **Component Primitives**| [Base UI](https://base-ui.com/) & [Shadcn UI](https://ui.shadcn.com/) | `^1.8.0` / `^4.21.0` | Accessible, unstyled primitives (Dialog, Sheet, Sidebar, Popover) |
| **Icons** | [Lucide React](https://lucide.dev/) | `^1.43.0` | Comprehensive clinical and interface icon library |
| **Data Fetching & Cache**| [TanStack React Query](https://tanstack.com/query) | `^5.102.8` | Server-state caching, mutations, optimistic updates |
| **Forms & Validation** | [TanStack React Form](https://tanstack.com/form) + [Zod](https://zod.dev/) | `^1.33.5` / `^4.5.4` | Type-safe form management and schema validation |
| **HTTP Client** | [ofetch](https://github.com/unjs/ofetch) | `^1.5.1` | Ultra-lightweight fetch client with automatic JSON parsing and cookie credentials |
| **Authentication** | Custom JWT + [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google) | `^0.13.5` | Google Sign-In and secure session cookies |
| **Dates & Scheduling** | [date-fns](https://date-fns.org/) & [react-day-picker](https://daypicker.dev/) | `^4.4.0` / `^10.0.1`| Date math, slot formatting, and calendar pickers |
| **Linter & Formatter** | [Biome](https://biomejs.dev/) | `2.4.2` | Fast linting, formatting, and import organization |

---

## 3. Directory & File Architecture

```
ph-healthcare-frontend/
├── public/                     # Static assets, branding, illustrations
├── src/
│   ├── api/                    # API service layers (communicates with backend)
│   │   ├── appointment.api.ts  # Booking, fetching, and updating appointments
│   │   ├── auth.api.ts         # Login, registration, OTP verification, Google auth
│   │   ├── chat.api.ts         # AI Health Assistant RAG messaging
│   │   ├── doctor.api.ts       # Doctor applications, directory queries, reviews
│   │   ├── schedule.api.ts     # Slot creation, queries, draft/publish operations
│   │   └── index.ts            # Central API exports
│   │
│   ├── app/                    # Next.js App Router (Pages, Layouts & Route Groups)
│   │   ├── (public)/           # Public-facing routes (Header + Footer layout)
│   │   │   ├── (authentication)/
│   │   │   │   ├── login/      # Patient, Doctor & Admin authentication
│   │   │   │   ├── register/   # Patient registration & OTP verification
│   │   │   │   └── apply/      # Doctor onboarding application & OTP verification
│   │   │   └── (marketing)/
│   │   │       ├── page.tsx    # Landing / Homepage (Hero, Specialties, Stats)
│   │   │       ├── doctors/    # Doctor directory with faceted filters
│   │   │       │   └── [id]/   # Doctor profile & interactive slot booking modal
│   │   │       └── about-us/   # Platform story and trust credentials
│   │   │
│   │   ├── (dashboard)/        # Protected dashboard shell with role sidebar
│   │   │   ├── dashboard/      # Patient portal
│   │   │   │   ├── page.tsx    # Patient overview, upcoming consultations
│   │   │   │   └── my-appointments/ # Active, past & canceled appointments
│   │   │   ├── doctor/         # Doctor portal
│   │   │   │   ├── page.tsx    # Doctor overview, today's consultation queue
│   │   │   │   └── schedules/  # Schedule builder, calendar, and slot publisher
│   │   │   └── admin/          # Admin / Super Admin portal
│   │   │       ├── page.tsx    # Platform overview, revenue & trends
│   │   │       └── approve-doctor/ # Doctor credential inspection & verification
│   │   │
│   │   ├── globals.css         # Tailwind v4 configuration and design tokens
│   │   └── layout.tsx          # Root HTML layout with React Query & Google Auth providers
│   │
│   ├── components/             # Reusable UI & business logic components
│   │   ├── auth/               # Guards: AuthGuard, RoleGuard, AccessDenied, AuthLoading
│   │   ├── dashboard/          # DashboardShell, DashboardSidebar, breadcrumbs
│   │   ├── form/               # LoginForm, RegisterForm, VerifyForm, DoctorApplyForm
│   │   ├── layout/public/      # Public Header, Navbar, Mobile Menu, Footer
│   │   ├── modules/            # Domain-specific feature modules
│   │   │   ├── chat/           # ChatWidget, ChatMessage, ChatDoctorCard
│   │   │   ├── doctor-approval/# DoctorApprovalTable, DoctorReviewSheet
│   │   │   ├── doctor-schedule/# ScheduleTable, ScheduleCreateDialog, Actions
│   │   │   ├── doctors/        # DoctorList, DoctorBookingSheet, Filters
│   │   │   ├── google-login/   # GoogleLogin button integration
│   │   │   ├── homepage/       # Hero, Specialties, Features, Testimonials
│   │   │   └── my-appointments/# AppointmentList, AppointmentCard, Actions
│   │   └── ui/                 # Atomic design tokens (button, card, dialog, table, tabs, etc.)
│   │
│   ├── hooks/                  # Custom React & TanStack Query hooks
│   │   ├── appointment.hook.ts # useMyAppointments, useBookAppointment, useCancelAppointment
│   │   ├── auth.hook.ts        # useLogin, useRegister, useVerify, useCurrentUser
│   │   ├── chat.hook.ts        # useAIChatMutation, message streaming
│   │   ├── doctor.hook.ts      # useDoctors, useDoctorDetail, useApproveDoctor
│   │   ├── schedule.hook.ts    # useDoctorSchedules, useCreateSchedule
│   │   ├── debounce.hook.ts    # useDebounce for search inputs
│   │   └── use-mobile.ts       # Responsive viewport listener
│   │
│   ├── lib/                    # Core utilities & API client
│   │   ├── apiClient.ts        # Configured ofetch instance with baseURL & credentials
│   │   └── utils.ts            # cn() class merging utility
│   │
│   ├── providers/              # React Context Providers
│   │   ├── query.provider.tsx  # TanStack QueryClientProvider with optimal cache settings
│   │   ├── google-auth.provider.tsx # Google OAuth Client ID wrapper
│   │   └── index.tsx           # Aggregated root providers
│   │
│   ├── routes/                 # Navigation definitions
│   │   ├── admin.routes.ts     # Admin sidebar navigation schema
│   │   ├── doctor.routes.ts    # Doctor sidebar navigation schema
│   │   ├── patient.routes.ts   # Patient sidebar navigation schema
│   │   └── index.ts
│   │
│   ├── types/                  # TypeScript interface contracts
│   │   ├── api.type.ts         # Generic API response and pagination types
│   │   ├── appointment.type.ts # Appointment, Payment, and Status contracts
│   │   ├── auth.type.ts        # Auth payloads and token payloads
│   │   ├── chat.type.ts        # AI Chat message and doctor payload types
│   │   ├── doctor.type.ts      # Doctor profiles, qualifications, and verifications
│   │   ├── schedule.type.ts    # Schedule slots, times, and publication states
│   │   └── user.type.ts        # User roles (PATIENT, DOCTOR, ADMIN, SUPER_ADMIN)
│   │
│   ├── utils/                  # Helper functions
│   │   └── file-size.util.ts   # File size formatters for resumes/medical docs
│   │
│   └── validation/             # Zod validation schemas
│       ├── auth.validation.ts  # Login, Register, and OTP validation rules
│       ├── doctor-apply-validation.ts # Doctor application schema with file size/type rules
│       └── schedule.validation.ts # Schedule time-range validation
│
├── biome.json                  # Biome code formatting and linting configuration
├── components.json             # Shadcn UI configuration file
├── next.config.ts              # Next.js compiler and image domain settings
├── package.json                # Project dependencies and script runner
├── postcss.config.mjs          # PostCSS configuration
└── tsconfig.json               # TypeScript compiler configuration
```

---

## 4. User Roles & Permission Model

The platform enforces strict role-based access control (RBAC) across three distinct user roles:

```mermaid
graph TD
    User([User Enters Platform]) --> AuthCheck{Authenticated?}
    AuthCheck -- No --> PublicPages[Public Discovery, Doctors, Login, Register, Apply]
    AuthCheck -- Yes --> RoleCheck{User Role}

    RoleCheck -- PATIENT --> PatientPortal["/dashboard/*<br/>(My Appointments, Bookings, Prescriptions)"]
    RoleCheck -- DOCTOR --> DoctorPortal["/doctor/*<br/>(Schedules, Queue, Patient Care, Prescriptions)"]
    RoleCheck -- ADMIN / SUPER_ADMIN --> AdminPortal["/admin/*<br/>(Doctor Approvals, Analytics, User Management)"]
```

### Role Summary:
1. **`PATIENT`**:
   - Access to `/dashboard` and `/dashboard/my-appointments`.
   - Search, book, and pay for appointments.
   - Upload past medical reports and download issued digital prescriptions.
2. **`DOCTOR`**:
   - Access to `/doctor` and `/doctor/schedules`.
   - Setup consultation slots, toggle draft/publish status, and configure teleconsultation links.
   - Access patient queue and write e-prescriptions.
3. **`ADMIN` / `SUPER_ADMIN`**:
   - Access to `/admin` and `/admin/approve-doctor`.
   - Inspect doctor application documents (BMDC medical license number, degree qualifications, CV).
   - Approve or reject applications with transparent feedback.
   - Audit bKash payment transactions and oversee platform metrics.

---

## 5. Core Feature Modules

### 5.1 Public Discovery & Booking
- **Doctor Directory (`/doctors`)**:
  - Filter by medical specialty, experience range, consultation fee range, and gender.
  - Live availability indicators ("Available Today", "Next slot: Tomorrow").
- **Booking Flow (`/doctors/[id]`)**:
  - Interactive schedule picker grouped into morning, afternoon, and evening slots.
  - Real-time slot status (`Available`, `Booked`, `Selected`).
  - Automated serial number assignment and bKash payment gateway integration.

### 5.2 AI Health Assistant (Vector RAG Chat Widget)
- Floating assistant at the bottom-right of the screen.
- Accepts natural language symptom descriptions (e.g. *"I've had severe migraines and dizziness for two days"*).
- Connects to backend vector search (`doctor_embeddings`) to recommend relevant doctors and allows booking directly from the chat window.

### 5.3 Patient Appointments Hub (`/dashboard/my-appointments`)
- Segmented status tabs:
  - **Upcoming**: Scheduled appointments with countdown timer, "Join Call" button (active 15 mins prior), and calendar export.
  - **Completed**: Past consultations with downloadable e-prescriptions and doctor review triggers.
  - **Pending Payment**: Unpaid slots with an active payment completion countdown.
  - **Canceled**: Terminated consultations with refund status tracking.

### 5.4 Doctor Schedule & Queue Management (`/doctor/schedules`)
- Multi-slot generation: Select date range, start/end time, consultation duration per slot, and meeting link.
- Batch draft or instant publication.
- Visual calendar and tabular list view with quick-action toggles.

### 5.5 Admin Doctor Approval Hub (`/admin/approve-doctor`)
- Roster of pending doctor applicants.
- Side-by-side verification drawer displaying uploaded credentials, license numbers, and qualifications.
- 1-click Approval or Rejection (with mandatory rejection reason sent to the doctor).

---

## 6. Environment Setup & Configuration

### Prerequisites
- Node.js version `>= 20.x`
- npm or pnpm package manager

### Environment Variables
Create a `.env` file in the root of `ph-healthcare-frontend/`:

```env
# Backend API Base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1

# Google OAuth Client ID (for Google Sign-In)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

### Installation & Run Scripts
```bash
# 1. Install dependencies
npm install

# 2. Run in development mode
npm run dev
# The application will start at http://localhost:3000

# 3. Code formatting and linting
npm run lint      # Check with Biome
npm run format    # Format with Biome

# 4. Production build
npm run build
npm run start
```

---

## 7. State Management & API Integration Pattern

- **Server-State Management**: Handled via **TanStack React Query**.
  - Query keys follow structured arrays (e.g., `["doctors", filters]`, `["schedules", doctorId]`, `["appointments", "my-appointments"]`).
  - Mutations automatically invalidate related queries to guarantee fresh data without full-page reloads.
- **Client Forms**: Managed via **TanStack React Form** paired with **Zod** validation schemas.
- **HTTP Client**: Powered by `ofetch` in [apiClient.ts](file:///D:/Next%20Level/Module-34%20PH-Healthcare/ph-healthcare-frontend/src/lib/apiClient.ts) configured with `credentials: "include"` for seamless HTTP-only JWT cookie sessions.

---

## 8. Summary of Completed & Upcoming Tasks

| Feature Area | Status | Notes |
| :--- | :--- | :--- |
| Core Architecture & Routing | ✅ Completed | Next.js 16 App Router, layout shells, RBAC guards |
| Design System & Styling | ✅ Completed | Tailwind v4 tokens, OKLCH theme, dark mode support |
| Authentication System | ✅ Completed | Credentials login/registration, OTP verification, Google OAuth |
| Doctor Onboarding (`/apply`) | ✅ Completed | Multi-field application with document validation |
| AI Health Assistant Widget | ✅ Completed | Floating UI with interactive doctor recommendation cards |
| Doctor Schedule Creator | 🟡 Polishing | Slot builder is functional; enhancing calendar visualization |
| Doctor Directory & Search | 🟡 Polishing | Expanding filter drawer and mobile responsiveness |
| Patient Appointments Hub | 🟡 Polishing | Enhancing video countdown and past prescription download |
| Admin Approval Hub | 🟡 Polishing | Polishing side-by-side credential review drawer |
| E-Prescription Generator | 🔵 Planned | Prescription authoring form with PDF download |
