# Technical Architecture - Estimation Costing Application
## Comprehensive Architecture Documentation

Version: 1.0.0
Last Updated: October 2025
Built with: Next.js 15, TypeScript, Firebase

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Technology Stack](#2-technology-stack)
3. [Complete Folder Structure](#3-complete-folder-structure)
4. [Component Hierarchy](#4-component-hierarchy)
5. [Data Flow Architecture](#5-data-flow-architecture)
6. [Type System Design](#6-type-system-design)
7. [State Management Strategy](#7-state-management-strategy)
8. [Routing Structure](#8-routing-structure)
9. [Firebase Architecture](#9-firebase-architecture)
10. [API Design](#10-api-design)
11. [Authentication Flow](#11-authentication-flow)
12. [File Upload Flow](#12-file-upload-flow)
13. [Calculation Engine Architecture](#13-calculation-engine-architecture)
14. [Performance & Optimization](#14-performance--optimization)
15. [Security Architecture](#15-security-architecture)
16. [Testing Strategy](#16-testing-strategy)
17. [Deployment Architecture](#17-deployment-architecture)

---

## 1. System Overview

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT TIER (Browser)                        │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │              Next.js 15 Application (React 19)                │  │
│  │  ┌────────────────────────────────────────────────────────┐   │  │
│  │  │  Presentation Layer                                     │   │  │
│  │  │  - UI Components (shadcn/ui + Tailwind CSS)            │   │  │
│  │  │  - Forms (React Hook Form + Zod)                       │   │  │
│  │  │  - Charts & Visualizations (Recharts)                  │   │  │
│  │  └────────────────────────────────────────────────────────┘   │  │
│  │  ┌────────────────────────────────────────────────────────┐   │  │
│  │  │  Application Layer                                      │   │  │
│  │  │  - State Management (React Context API)                │   │  │
│  │  │  - Custom Hooks (useEstimation, useAuth)               │   │  │
│  │  │  - Routing (Next.js App Router)                        │   │  │
│  │  └────────────────────────────────────────────────────────┘   │  │
│  │  ┌────────────────────────────────────────────────────────┐   │  │
│  │  │  Business Logic Layer                                   │   │  │
│  │  │  - Calculation Engine (Pure Functions)                 │   │  │
│  │  │  - Validation Logic (Zod Schemas)                      │   │  │
│  │  │  - Data Transformation                                 │   │  │
│  │  └────────────────────────────────────────────────────────┘   │  │
│  │  ┌────────────────────────────────────────────────────────┐   │  │
│  │  │  Service Layer                                          │   │  │
│  │  │  - Firebase Services (Auth, Firestore, Storage)        │   │  │
│  │  │  - API Clients (NALCO API, Email Service)              │   │  │
│  │  └────────────────────────────────────────────────────────┘   │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    ↕ HTTPS
┌─────────────────────────────────────────────────────────────────────┐
│                     BACKEND TIER (Firebase)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ Firebase Auth│  │  Firestore   │  │   Storage    │              │
│  │  - Email/Pwd │  │  - NoSQL DB  │  │  - Files     │              │
│  │  - Google    │  │  - Real-time │  │  - PDFs      │              │
│  │  - JWT       │  │  - Indexes   │  │  - Images    │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Functions  │  │   Hosting    │  │   Rules      │              │
│  │  - Triggers  │  │  - CDN       │  │  - Security  │              │
│  │  - Scheduled │  │  - SSL       │  │  - RBAC      │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
└─────────────────────────────────────────────────────────────────────┘
                                    ↕
┌─────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES TIER                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  NALCO API   │  │  Email (SMTP)│  │  Monitoring  │              │
│  │  - Material  │  │  - SendGrid  │  │  - Sentry    │              │
│  │    Rates     │  │  - Quotes    │  │  - Analytics │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
└─────────────────────────────────────────────────────────────────────┘
```

### 1.2 Architecture Principles

1. **Separation of Concerns**: Clear boundaries between UI, business logic, and data layers
2. **Type Safety**: TypeScript strict mode with comprehensive type definitions
3. **Component Composition**: Reusable, composable UI components
4. **Server Components**: Leverage Next.js 15 Server Components for performance
5. **Client Components**: Interactive components marked with 'use client'
6. **Immutability**: All state updates follow immutability principles
7. **Pure Functions**: Calculation engine uses pure functions for testability
8. **Security First**: Firebase rules, authentication checks, input validation
9. **Progressive Enhancement**: Core functionality works without JavaScript
10. **Accessibility**: WCAG 2.1 AA compliance

### 1.3 Design Patterns

- **Factory Pattern**: Calculation engine orchestrator
- **Strategy Pattern**: Different calculation strategies based on parameters
- **Observer Pattern**: React Context API for state management
- **Composite Pattern**: Component composition (Wizard, DataTable)
- **HOC Pattern**: withAuth for protected routes
- **Render Props**: DataTable with custom renderers
- **Custom Hooks**: Reusable logic extraction

---

## 2. Technology Stack

### 2.1 Frontend Technologies

#### Core Framework
```json
{
  "next": "15.5.5",
  "react": "19.1.0",
  "react-dom": "19.1.0",
  "typescript": "^5.0.0"
}
```

**Rationale**: Next.js 15 provides:
- App Router with React Server Components
- Automatic code splitting
- Built-in optimization
- SEO-friendly SSR/SSG
- API routes for backend logic

#### Styling & UI
```json
{
  "tailwindcss": "^4.0.0",
  "@tailwindcss/postcss": "^4.0.0",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.3.1"
}
```

**UI Components**: shadcn/ui (Radix UI primitives)
- Accessible by default (ARIA compliant)
- Customizable with Tailwind CSS
- No runtime JS for static components
- Tree-shakable

#### Forms & Validation
```json
{
  "react-hook-form": "^7.65.0",
  "@hookform/resolvers": "^5.2.2",
  "zod": "^4.1.12"
}
```

**Benefits**:
- Type-safe form validation
- Minimal re-renders (uncontrolled forms)
- Built-in error handling
- Schema-based validation

#### Data Visualization
```json
{
  "recharts": "^2.15.4",
  "date-fns": "^4.1.0"
}
```

**Features**:
- Responsive charts
- Composable chart components
- Built on D3.js
- Lightweight (compared to alternatives)

#### State Management
```json
{
  "react": "19.1.0"  // Context API + Hooks
}
```

**Why no Redux/Zustand**:
- Context API sufficient for app size
- Built-in React feature
- Better TypeScript integration
- Simpler mental model

### 2.2 Backend Technologies

#### Firebase Services
```json
{
  "firebase": "^10.0.0",
  "firebase-admin": "^12.0.0"
}
```

**Services Used**:
- **Authentication**: User management, JWT tokens
- **Firestore**: NoSQL database for estimations, quotes, master data
- **Storage**: File storage for PDFs, drawings, images
- **Functions**: Serverless compute (triggers, scheduled jobs)
- **Hosting**: CDN-backed hosting with SSL

**Why Firebase**:
- Serverless architecture (no infrastructure management)
- Real-time capabilities
- Automatic scaling
- Built-in security rules
- Cost-effective for MVP
- Easy integration with Next.js

### 2.3 Development Tools

#### Code Quality
```json
{
  "eslint": "^9.0.0",
  "eslint-config-next": "15.5.5",
  "@typescript-eslint/parser": "^6.0.0",
  "@typescript-eslint/eslint-plugin": "^6.0.0"
}
```

#### Testing
```json
{
  "jest": "^29.0.0",
  "@testing-library/react": "^14.0.0",
  "@testing-library/jest-dom": "^6.0.0",
  "playwright": "^1.40.0"
}
```

**Testing Strategy**:
- Unit tests: Calculation functions (Jest)
- Integration tests: Components (Testing Library)
- E2E tests: User flows (Playwright)

#### Build & Deploy
- **Vercel**: Automatic deployments, edge functions, analytics
- **GitHub Actions**: CI/CD pipeline
- **Firebase CLI**: Firestore/Functions deployment

---

## 3. Complete Folder Structure

### 3.1 Project Root Structure

```
inticore-next/
├── .github/                    # GitHub configurations
│   └── workflows/
│       ├── ci.yml             # Continuous Integration
│       ├── deploy.yml         # Deployment pipeline
│       └── test.yml           # Test automation
│
├── .vscode/                    # VS Code workspace settings
│   ├── settings.json          # Editor config
│   ├── extensions.json        # Recommended extensions
│   └── launch.json            # Debug configurations
│
├── app/                        # Next.js 15 App Router
│   ├── (auth)/                # Auth route group (unauthenticated)
│   │   ├── login/
│   │   │   ├── page.tsx       # Login page
│   │   │   └── loading.tsx    # Loading state
│   │   ├── register/
│   │   │   └── page.tsx       # Registration page
│   │   ├── forgot-password/
│   │   │   └── page.tsx       # Password reset
│   │   └── layout.tsx         # Auth layout wrapper
│   │
│   ├── (dashboard)/           # Dashboard route group (authenticated)
│   │   ├── dashboard/
│   │   │   ├── page.tsx       # Dashboard home
│   │   │   └── loading.tsx
│   │   │
│   │   ├── estimations/
│   │   │   ├── page.tsx       # List all estimations
│   │   │   ├── new/
│   │   │   │   └── page.tsx   # Create new estimation
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx   # View estimation
│   │   │   │   ├── edit/
│   │   │   │   │   └── page.tsx # Edit estimation
│   │   │   │   └── loading.tsx
│   │   │   └── loading.tsx
│   │   │
│   │   ├── quotes/
│   │   │   ├── page.tsx       # List all quotes
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx   # View quote
│   │   │   │   ├── approve/
│   │   │   │   │   └── page.tsx # Approve quote
│   │   │   │   └── export/
│   │   │   │       └── route.ts # PDF export
│   │   │   └── loading.tsx
│   │   │
│   │   ├── masters/           # Master data management
│   │   │   ├── page.tsx       # Master data overview
│   │   │   ├── materials/
│   │   │   │   └── page.tsx   # Material grades
│   │   │   ├── conversion-costs/
│   │   │   │   └── page.tsx   # Conversion cost matrix
│   │   │   ├── machines/
│   │   │   │   └── page.tsx   # Machine rates
│   │   │   ├── heat-treatment/
│   │   │   │   └── page.tsx   # HT rates
│   │   │   ├── surface-treatment/
│   │   │   │   └── page.tsx   # Surface treatment rates
│   │   │   └── testing/
│   │   │       └── page.tsx   # Testing rates
│   │   │
│   │   ├── reports/
│   │   │   ├── page.tsx       # Reports dashboard
│   │   │   ├── cost-analysis/
│   │   │   │   └── page.tsx   # Cost analysis report
│   │   │   └── volume-trends/
│   │   │       └── page.tsx   # Volume trends report
│   │   │
│   │   ├── settings/
│   │   │   ├── page.tsx       # User settings
│   │   │   ├── profile/
│   │   │   │   └── page.tsx   # Profile management
│   │   │   └── preferences/
│   │   │       └── page.tsx   # User preferences
│   │   │
│   │   ├── admin/             # Admin-only routes
│   │   │   ├── page.tsx       # Admin dashboard
│   │   │   ├── users/
│   │   │   │   └── page.tsx   # User management
│   │   │   ├── audit-logs/
│   │   │   │   └── page.tsx   # Audit trail
│   │   │   └── system/
│   │   │       └── page.tsx   # System monitoring
│   │   │
│   │   └── layout.tsx         # Dashboard layout
│   │
│   ├── api/                   # API Routes (Server-side)
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts
│   │   │   ├── register/
│   │   │   │   └── route.ts
│   │   │   └── logout/
│   │   │       └── route.ts
│   │   │
│   │   ├── estimations/
│   │   │   ├── route.ts       # GET (list), POST (create)
│   │   │   ├── [id]/
│   │   │   │   └── route.ts   # GET, PUT, DELETE
│   │   │   └── drafts/
│   │   │       └── route.ts   # Draft management
│   │   │
│   │   ├── quotes/
│   │   │   ├── route.ts       # GET (list), POST (create)
│   │   │   └── [id]/
│   │   │       ├── route.ts   # GET, PUT, DELETE
│   │   │       ├── approve/
│   │   │       │   └── route.ts
│   │   │       └── pdf/
│   │   │           └── route.ts
│   │   │
│   │   ├── master-data/
│   │   │   ├── materials/
│   │   │   │   └── route.ts
│   │   │   ├── conversion-costs/
│   │   │   │   └── route.ts
│   │   │   ├── machines/
│   │   │   │   └── route.ts
│   │   │   ├── heat-treatment/
│   │   │   │   └── route.ts
│   │   │   ├── surface-treatment/
│   │   │   │   └── route.ts
│   │   │   └── testing/
│   │   │       └── route.ts
│   │   │
│   │   ├── nalco/
│   │   │   └── route.ts       # Fetch NALCO rates
│   │   │
│   │   └── upload/
│   │       └── route.ts       # File upload handler
│   │
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   ├── loading.tsx            # Global loading
│   ├── error.tsx              # Error boundary
│   ├── not-found.tsx          # 404 page
│   └── globals.css            # Global styles
│
├── components/                # React components
│   ├── layout/                # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── DashboardLayout.tsx
│   │   ├── AuthLayout.tsx
│   │   └── MobileNav.tsx
│   │
│   ├── shared/                # Shared/reusable components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Textarea.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Radio.tsx
│   │   ├── Modal.tsx
│   │   ├── Dialog.tsx
│   │   ├── Card.tsx
│   │   ├── Table.tsx
│   │   ├── DataTable.tsx      # Advanced table with sorting, filtering
│   │   ├── Pagination.tsx
│   │   ├── Loading.tsx
│   │   ├── Spinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── SuccessMessage.tsx
│   │   ├── FileUpload.tsx
│   │   ├── StatCard.tsx
│   │   ├── Badge.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Tabs.tsx
│   │   ├── Accordion.tsx
│   │   └── Breadcrumbs.tsx
│   │
│   ├── features/              # Feature-specific components
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   ├── ForgotPasswordForm.tsx
│   │   │   ├── PasswordResetForm.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── RoleGuard.tsx
│   │   │
│   │   ├── estimation/
│   │   │   ├── EstimationWizard.tsx     # Main wizard component
│   │   │   ├── steps/
│   │   │   │   ├── Step1_ProjectInfo.tsx
│   │   │   │   ├── Step2_FileUploads.tsx
│   │   │   │   ├── Step3_MaterialSelection.tsx
│   │   │   │   ├── Step4_CastingProcess.tsx
│   │   │   │   ├── Step5_HeatTreatment.tsx
│   │   │   │   ├── Step6_SurfaceFinishing.tsx
│   │   │   │   ├── Step7_Machining.tsx
│   │   │   │   ├── Step8_SurfaceTreatment.tsx
│   │   │   │   ├── Step9_Testing.tsx
│   │   │   │   └── Step10_Packaging.tsx
│   │   │   ├── WizardNavigation.tsx
│   │   │   ├── ProgressIndicator.tsx
│   │   │   ├── CostPreview.tsx          # Real-time cost display
│   │   │   ├── DraftManager.tsx         # Auto-save drafts
│   │   │   ├── EstimationList.tsx
│   │   │   ├── EstimationCard.tsx
│   │   │   └── EstimationFilters.tsx
│   │   │
│   │   ├── quote/
│   │   │   ├── QuoteGenerator.tsx
│   │   │   ├── QuoteHeader.tsx
│   │   │   ├── CostBreakdown.tsx
│   │   │   ├── CategorySummary.tsx      # Material/Mfg/Quality/Logistics
│   │   │   ├── VolumeImpact.tsx         # Volume sensitivity table
│   │   │   ├── PDFExport.tsx
│   │   │   ├── QuoteList.tsx
│   │   │   ├── QuoteCard.tsx
│   │   │   ├── QuoteDetail.tsx
│   │   │   ├── ApprovalWorkflow.tsx
│   │   │   ├── ApprovalActions.tsx
│   │   │   └── QuoteFilters.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── KPICards.tsx
│   │   │   ├── RecentActivity.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   ├── charts/
│   │   │   │   ├── CostBreakdownChart.tsx
│   │   │   │   ├── VolumeTrendChart.tsx
│   │   │   │   ├── ConversionRateChart.tsx
│   │   │   │   └── MaterialUsageChart.tsx
│   │   │   └── Notifications.tsx
│   │   │
│   │   ├── master-data/
│   │   │   ├── MaterialGradesTable.tsx
│   │   │   ├── MaterialGradeForm.tsx
│   │   │   ├── ConversionCostGrid.tsx   # 4x4 matrix editor
│   │   │   ├── MachineRatesTable.tsx
│   │   │   ├── MachineRateForm.tsx
│   │   │   ├── HeatTreatmentRatesTable.tsx
│   │   │   ├── SurfaceTreatmentRatesTable.tsx
│   │   │   ├── TestingRatesTable.tsx
│   │   │   ├── DataImportExport.tsx
│   │   │   └── MasterDataSync.tsx       # NALCO API sync
│   │   │
│   │   └── admin/
│   │       ├── UserManagement.tsx
│   │       ├── UserTable.tsx
│   │       ├── UserForm.tsx
│   │       ├── RoleAssignment.tsx
│   │       ├── SystemMonitoring.tsx
│   │       ├── AuditTrailViewer.tsx
│   │       ├── AuditLogTable.tsx
│   │       └── SystemStats.tsx
│   │
│   └── ui/                    # shadcn/ui components
│       ├── accordion.tsx
│       ├── alert.tsx
│       ├── alert-dialog.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── dialog.tsx
│       ├── drawer.tsx
│       ├── dropdown-menu.tsx
│       ├── empty.tsx
│       ├── field.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input.tsx
│       ├── input-group.tsx
│       ├── input-otp.tsx
│       ├── item.tsx
│       ├── kbd.tsx
│       ├── label.tsx
│       ├── menubar.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── resizable.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── spinner.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toggle.tsx
│       ├── toggle-group.tsx
│       └── tooltip.tsx
│
├── lib/                       # Core libraries and utilities
│   ├── firebase/              # Firebase SDK setup
│   │   ├── config.ts          # Firebase configuration
│   │   ├── auth.ts            # Auth helpers
│   │   ├── firestore.ts       # Firestore helpers
│   │   ├── storage.ts         # Storage helpers
│   │   └── admin.ts           # Admin SDK (server-side)
│   │
│   ├── types/                 # TypeScript type definitions
│   │   ├── index.ts           # Re-exports
│   │   ├── user.ts            # User types
│   │   ├── estimation.ts      # Estimation types
│   │   ├── quote.ts           # Quote types
│   │   ├── master-data.ts     # Master data types
│   │   ├── calculation.ts     # Calculation types
│   │   └── api.ts             # API response types
│   │
│   ├── constants/             # Application constants
│   │   ├── index.ts           # Re-exports
│   │   ├── routes.ts          # Route constants
│   │   ├── master-data.ts     # Master data constants
│   │   ├── config.ts          # App configuration
│   │   └── messages.ts        # User messages
│   │
│   ├── utils/                 # Utility functions
│   │   ├── calculations/      # Calculation engine
│   │   │   ├── index.ts       # Re-exports
│   │   │   ├── orchestrator.ts        # Main calculation flow
│   │   │   ├── rawMaterial.ts         # Raw material cost
│   │   │   ├── conversion.ts          # Conversion cost
│   │   │   ├── core.ts                # Core cost
│   │   │   ├── heatTreatment.ts       # Heat treatment cost
│   │   │   ├── shotBlasting.ts        # Shot blasting cost
│   │   │   ├── machining.ts           # Machining cost
│   │   │   ├── surfaceTreatment.ts    # Surface treatment cost
│   │   │   ├── testing.ts             # Testing cost
│   │   │   ├── scrap.ts               # Scrap allowance
│   │   │   ├── overhead.ts            # Overhead calculation
│   │   │   ├── inventory.ts           # Inventory cost
│   │   │   ├── packaging.ts           # Packaging cost
│   │   │   ├── transportation.ts      # Transportation cost
│   │   │   └── helpers.ts             # Calculation helpers
│   │   │
│   │   ├── validation/        # Validation schemas
│   │   │   ├── schemas.ts     # Zod schemas
│   │   │   └── validators.ts  # Custom validators
│   │   │
│   │   ├── formatters.ts      # Data formatters (currency, date, number)
│   │   ├── helpers.ts         # General helpers
│   │   ├── pdf.ts             # PDF generation utilities
│   │   └── cn.ts              # Class name utility (clsx + tailwind-merge)
│   │
│   ├── context/               # React Context providers
│   │   ├── AuthContext.tsx    # Authentication context
│   │   ├── EstimationContext.tsx
│   │   ├── QuoteContext.tsx
│   │   ├── MasterDataContext.tsx
│   │   └── ThemeContext.tsx   # Theme provider
│   │
│   └── services/              # API service layer
│       ├── estimationService.ts
│       ├── quoteService.ts
│       ├── masterDataService.ts
│       ├── userService.ts
│       ├── nalcoService.ts    # NALCO API integration
│       └── emailService.ts    # Email notifications
│
├── hooks/                     # Custom React hooks
│   ├── use-mobile.ts          # Mobile detection
│   ├── use-auth.ts            # Authentication hook
│   ├── use-estimation.ts      # Estimation CRUD
│   ├── use-quote.ts           # Quote CRUD
│   ├── use-master-data.ts     # Master data access
│   ├── use-file-upload.ts     # File upload with progress
│   ├── use-debounce.ts        # Debounce hook
│   ├── use-local-storage.ts   # Local storage hook
│   └── use-toast.ts           # Toast notifications
│
├── functions/                 # Firebase Cloud Functions
│   ├── src/
│   │   ├── index.ts           # Functions entry point
│   │   ├── triggers/
│   │   │   ├── onEstimationCreate.ts
│   │   │   ├── onQuoteApprove.ts
│   │   │   └── onMasterDataUpdate.ts
│   │   ├── scheduled/
│   │   │   └── syncNalcoRates.ts
│   │   └── https/
│   │       └── sendQuoteEmail.ts
│   ├── package.json
│   └── tsconfig.json
│
├── public/                    # Static assets
│   ├── images/
│   │   ├── logo.png
│   │   ├── logo-white.png
│   │   └── favicon.ico
│   ├── icons/
│   └── fonts/
│
├── docs/                      # Documentation
│   ├── PROJECT_PLAN.md
│   ├── PROGRESS.md
│   ├── ARCHITECTURE.md        # This file
│   ├── PHASE_1_SPEC.md
│   ├── MASTER_DATA_REFERENCE.md
│   └── API_DOCUMENTATION.md
│
├── tests/                     # Test files
│   ├── unit/
│   │   ├── calculations/
│   │   │   ├── rawMaterial.test.ts
│   │   │   ├── conversion.test.ts
│   │   │   └── orchestrator.test.ts
│   │   └── utils/
│   │       ├── formatters.test.ts
│   │       └── helpers.test.ts
│   ├── integration/
│   │   ├── estimation-flow.test.tsx
│   │   ├── quote-generation.test.tsx
│   │   └── master-data.test.tsx
│   └── e2e/
│       ├── auth.spec.ts
│       ├── estimation-wizard.spec.ts
│       └── quote-approval.spec.ts
│
├── .env.local                 # Local environment variables
├── .env.example               # Environment variables template
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Prettier configuration
├── .gitignore                 # Git ignore rules
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.mjs         # PostCSS configuration
├── tsconfig.json              # TypeScript configuration
├── components.json            # shadcn/ui configuration
├── firebase.json              # Firebase configuration
├── firestore.rules            # Firestore security rules
├── firestore.indexes.json     # Firestore indexes
├── storage.rules              # Storage security rules
├── package.json               # Dependencies
├── package-lock.json          # Dependency lock file
└── README.md                  # Project README
```

### 3.2 Folder Responsibilities

#### `/app` - Next.js App Router
- **Route Groups**: `(auth)` and `(dashboard)` for layout separation
- **File Conventions**: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`
- **API Routes**: Server-side endpoints in `/api` directory
- **Metadata**: SEO optimization with Next.js metadata API

#### `/components` - UI Components
- **layout/**: Structural components (Navbar, Sidebar, Footer)
- **shared/**: Generic reusable components
- **features/**: Domain-specific components
- **ui/**: shadcn/ui component library

#### `/lib` - Core Libraries
- **firebase/**: Firebase SDK initialization and helpers
- **types/**: TypeScript type definitions (single source of truth)
- **constants/**: Application-wide constants
- **utils/**: Pure utility functions
- **context/**: React Context providers
- **services/**: API service layer

#### `/hooks` - Custom Hooks
- Extract reusable stateful logic
- Follow `use*` naming convention
- Return consistent interfaces

#### `/functions` - Firebase Cloud Functions
- Serverless backend logic
- Triggers (onCreate, onUpdate, onDelete)
- Scheduled jobs (cron)
- HTTPS callable functions

---

## 4. Component Hierarchy

### 4.1 Component Tree (ASCII Diagram)

```
Application Root
│
├─── RootLayout (app/layout.tsx)
│    ├─ ThemeProvider
│    ├─ AuthProvider
│    ├─ MasterDataProvider
│    └─ Toaster
│
├─── AuthLayout (app/(auth)/layout.tsx)
│    │
│    ├─── LoginPage
│    │    └─ LoginForm
│    │       ├─ Input (email)
│    │       ├─ Input (password)
│    │       ├─ Button (submit)
│    │       └─ Link (forgot password)
│    │
│    ├─── RegisterPage
│    │    └─ RegisterForm
│    │       ├─ Input (name)
│    │       ├─ Input (email)
│    │       ├─ Input (password)
│    │       ├─ Input (confirm password)
│    │       └─ Button (submit)
│    │
│    └─── ForgotPasswordPage
│         └─ ForgotPasswordForm
│            ├─ Input (email)
│            └─ Button (submit)
│
└─── DashboardLayout (app/(dashboard)/layout.tsx)
     ├─ Navbar
     │  ├─ Logo
     │  ├─ SearchBar
     │  ├─ NotificationBell
     │  └─ UserMenu
     │     ├─ Avatar
     │     └─ Dropdown
     │        ├─ Profile
     │        ├─ Settings
     │        └─ Logout
     │
     ├─ Sidebar
     │  ├─ Navigation
     │  │  ├─ NavItem (Dashboard)
     │  │  ├─ NavItem (Estimations)
     │  │  ├─ NavItem (Quotes)
     │  │  ├─ NavItem (Masters)
     │  │  ├─ NavItem (Reports)
     │  │  └─ NavItem (Admin)
     │  └─ CollapseToggle
     │
     ├─ Main Content Area
     │  │
     │  ├─── DashboardPage
     │  │    ├─ PageHeader
     │  │    ├─ KPICards
     │  │    │  ├─ StatCard (Total Estimations)
     │  │    │  ├─ StatCard (Active Quotes)
     │  │    │  ├─ StatCard (Approved This Month)
     │  │    │  └─ StatCard (Revenue)
     │  │    ├─ Charts
     │  │    │  ├─ CostBreakdownChart (Pie)
     │  │    │  ├─ VolumeTrendChart (Line)
     │  │    │  └─ ConversionRateChart (Bar)
     │  │    ├─ RecentActivity
     │  │    │  └─ ActivityList
     │  │    │     ├─ ActivityItem
     │  │    │     ├─ ActivityItem
     │  │    │     └─ ...
     │  │    └─ QuickActions
     │  │       ├─ Button (New Estimation)
     │  │       ├─ Button (View Quotes)
     │  │       └─ Button (Update Masters)
     │  │
     │  ├─── EstimationsPage
     │  │    ├─ PageHeader
     │  │    │  ├─ Title
     │  │    │  └─ Actions
     │  │    │     └─ Button (New Estimation)
     │  │    ├─ EstimationFilters
     │  │    │  ├─ SearchInput
     │  │    │  ├─ StatusFilter
     │  │    │  ├─ DateFilter
     │  │    │  └─ ClearFilters
     │  │    └─ EstimationList
     │  │       └─ DataTable
     │  │          ├─ TableHeader
     │  │          ├─ TableBody
     │  │          │  ├─ TableRow
     │  │          │  │  ├─ TableCell (Part Name)
     │  │          │  │  ├─ TableCell (Customer)
     │  │          │  │  ├─ TableCell (Status)
     │  │          │  │  ├─ TableCell (Cost)
     │  │          │  │  └─ TableCell (Actions)
     │  │          │  │     └─ DropdownMenu
     │  │          │  │        ├─ View
     │  │          │  │        ├─ Edit
     │  │          │  │        ├─ Generate Quote
     │  │          │  │        └─ Delete
     │  │          │  └─ ...
     │  │          └─ Pagination
     │  │
     │  ├─── NewEstimationPage
     │  │    └─ EstimationWizard
     │  │       ├─ ProgressIndicator
     │  │       │  ├─ Step 1 (Project Info)
     │  │       │  ├─ Step 2 (Uploads)
     │  │       │  ├─ Step 3 (Material)
     │  │       │  ├─ ...
     │  │       │  └─ Step 10 (Packaging)
     │  │       │
     │  │       ├─ WizardContent
     │  │       │  │
     │  │       │  ├─ Step1_ProjectInfo
     │  │       │  │  ├─ Input (Part Name)
     │  │       │  │  ├─ Input (Drawing Number)
     │  │       │  │  ├─ Input (Customer Name)
     │  │       │  │  ├─ Input (Annual Quantity)
     │  │       │  │  ├─ Input (Batch Size)
     │  │       │  │  └─ Select (Application Type)
     │  │       │  │
     │  │       │  ├─ Step2_FileUploads
     │  │       │  │  ├─ FileUpload (2D Drawing)
     │  │       │  │  ├─ FileUpload (Spec Sheet)
     │  │       │  │  └─ FileUpload (Email Snapshot)
     │  │       │  │
     │  │       │  ├─ Step3_MaterialSelection
     │  │       │  │  ├─ Select (Material Grade)
     │  │       │  │  ├─ Input (Finished Weight)
     │  │       │  │  ├─ Input (Melting Loss %)
     │  │       │  │  ├─ Input (NALCO Rate)
     │  │       │  │  └─ Button (Fetch Current Rate)
     │  │       │  │
     │  │       │  ├─ Step4_CastingProcess
     │  │       │  │  ├─ Select (Casting Method)
     │  │       │  │  ├─ Radio (Core Required?)
     │  │       │  │  └─ [IF Core Required]
     │  │       │  │     ├─ Select (Core Type)
     │  │       │  │     ├─ Input (Core Weight)
     │  │       │  │     └─ Select (Complexity Factor)
     │  │       │  │
     │  │       │  ├─ Step5_HeatTreatment
     │  │       │  │  ├─ Radio (Required?)
     │  │       │  │  └─ [IF Required]
     │  │       │  │     └─ Select (Treatment Type)
     │  │       │  │
     │  │       │  ├─ Step6_SurfaceFinishing
     │  │       │  │  ├─ Radio (Shot Blasting Required?)
     │  │       │  │  └─ [IF Required]
     │  │       │  │     ├─ Select (Blasting Media)
     │  │       │  │     └─ Input (Surface Area)
     │  │       │  │
     │  │       │  ├─ Step7_Machining
     │  │       │  │  ├─ Radio (Required?)
     │  │       │  │  └─ [IF Required]
     │  │       │  │     └─ MachiningOperations
     │  │       │  │        ├─ OperationList
     │  │       │  │        │  ├─ OperationItem
     │  │       │  │        │  │  ├─ Select (Machine)
     │  │       │  │        │  │  ├─ Input (Setup Time)
     │  │       │  │        │  │  ├─ Input (Cycle Time)
     │  │       │  │        │  │  ├─ Input (Batch Qty)
     │  │       │  │        │  │  ├─ Input (Hourly Rate)
     │  │       │  │        │  │  ├─ Input (Fixture Cost)
     │  │       │  │        │  │  ├─ Textarea (Description)
     │  │       │  │        │  │  └─ Button (Remove)
     │  │       │  │        │  └─ ...
     │  │       │  │        └─ Button (Add Operation)
     │  │       │  │
     │  │       │  ├─ Step8_SurfaceTreatment
     │  │       │  │  ├─ Checkbox (Powder Coating)
     │  │       │  │  │  └─ [IF Checked]
     │  │       │  │  │     ├─ Select (Color)
     │  │       │  │  │     ├─ Input (Thickness)
     │  │       │  │  │     ├─ Select (Prep Method)
     │  │       │  │  │     └─ Input (Surface Area)
     │  │       │  │  ├─ Checkbox (Anodizing)
     │  │       │  │  │  └─ [IF Checked]
     │  │       │  │  │     ├─ Select (Type)
     │  │       │  │  │     ├─ Select (Color)
     │  │       │  │  │     ├─ Checkbox (Masking)
     │  │       │  │  │     └─ Input (Surface Area)
     │  │       │  │  ├─ Checkbox (Painting)
     │  │       │  │  └─ Checkbox (Plating)
     │  │       │  │
     │  │       │  ├─ Step9_Testing
     │  │       │  │  ├─ Checkbox (Leak Testing)
     │  │       │  │  ├─ Checkbox (Radiography)
     │  │       │  │  ├─ Checkbox (Dye Penetrant)
     │  │       │  │  ├─ Checkbox (Chemical Test)
     │  │       │  │  ├─ Checkbox (Mechanical Test)
     │  │       │  │  └─ Checkbox (Other NDT)
     │  │       │  │
     │  │       │  └─ Step10_Packaging
     │  │       │     ├─ Radio (Domestic/Export)
     │  │       │     ├─ [IF Domestic]
     │  │       │     │  ├─ Select (Parcel Type)
     │  │       │     │  └─ Input (Units Per Package)
     │  │       │     ├─ [IF Export]
     │  │       │     │  ├─ Select (Pallet Type)
     │  │       │     │  ├─ Input (Destination)
     │  │       │     │  └─ Input (Units Per Pallet)
     │  │       │     └─ Select (Transport Mode)
     │  │       │
     │  │       ├─ CostPreview (Sidebar)
     │  │       │  ├─ LiveCostBreakdown
     │  │       │  │  ├─ LineItem (Raw Material)
     │  │       │  │  ├─ LineItem (Conversion)
     │  │       │  │  ├─ LineItem (Core)
     │  │       │  │  ├─ ...
     │  │       │  │  └─ TotalCost
     │  │       │  └─ SaveDraftButton
     │  │       │
     │  │       └─ WizardNavigation
     │  │          ├─ Button (Previous)
     │  │          ├─ Button (Save Draft)
     │  │          ├─ Button (Next)
     │  │          └─ Button (Submit) [on last step]
     │  │
     │  ├─── QuotesPage
     │  │    ├─ PageHeader
     │  │    ├─ QuoteFilters
     │  │    └─ QuoteList
     │  │       └─ DataTable
     │  │
     │  ├─── QuoteDetailPage
     │  │    ├─ QuoteHeader
     │  │    │  ├─ QuoteRef
     │  │    │  ├─ Status Badge
     │  │    │  ├─ Validity Date
     │  │    │  └─ Actions
     │  │    │     ├─ Button (Export PDF)
     │  │    │     ├─ Button (Send Email)
     │  │    │     └─ Button (Edit)
     │  │    ├─ Tabs
     │  │    │  ├─ Tab (Cost Breakdown)
     │  │    │  │  └─ CostBreakdown
     │  │    │  │     ├─ Table (Line Items)
     │  │    │  │     ├─ CategorySummary
     │  │    │  │     │  ├─ Card (Material Cost)
     │  │    │  │     │  ├─ Card (Manufacturing)
     │  │    │  │     │  ├─ Card (Quality/Service)
     │  │    │  │     │  └─ Card (Logistics)
     │  │    │  │     └─ VolumeImpact
     │  │    │  │        └─ Table (Volume Scenarios)
     │  │    │  ├─ Tab (Approval Workflow)
     │  │    │  │  └─ ApprovalWorkflow
     │  │    │  │     ├─ Timeline
     │  │    │  │     │  ├─ ApprovalStep (Estimator)
     │  │    │  │     │  ├─ ApprovalStep (Sales Manager)
     │  │    │  │     │  └─ ApprovalStep (Business Head)
     │  │    │  │     └─ ApprovalActions
     │  │    │  │        ├─ Button (Approve)
     │  │    │  │        ├─ Button (Reject)
     │  │    │  │        └─ Textarea (Comments)
     │  │    │  └─ Tab (History)
     │  │    │     └─ AuditTrail
     │  │    └─ RelatedEstimation (Link)
     │  │
     │  ├─── MasterDataPage
     │  │    ├─ Tabs
     │  │    │  ├─ Tab (Materials)
     │  │    │  │  └─ MaterialGradesTable
     │  │    │  │     ├─ TableToolbar
     │  │    │  │     │  ├─ Button (Add)
     │  │    │  │     │  ├─ Button (Import)
     │  │    │  │     │  └─ Button (Export)
     │  │    │  │     └─ DataTable
     │  │    │  ├─ Tab (Conversion Costs)
     │  │    │  │  └─ ConversionCostGrid
     │  │    │  │     └─ EditableGrid (4x4)
     │  │    │  ├─ Tab (Machines)
     │  │    │  │  └─ MachineRatesTable
     │  │    │  ├─ Tab (Heat Treatment)
     │  │    │  │  └─ HeatTreatmentRatesTable
     │  │    │  ├─ Tab (Surface Treatment)
     │  │    │  │  └─ SurfaceTreatmentRatesTable
     │  │    │  └─ Tab (Testing)
     │  │    │     └─ TestingRatesTable
     │  │    └─ LastUpdatedInfo
     │  │
     │  └─── AdminPage
     │       ├─ Tabs
     │       │  ├─ Tab (Users)
     │       │  │  └─ UserManagement
     │       │  │     ├─ UserTable
     │       │  │     └─ UserForm (Modal)
     │       │  ├─ Tab (Audit Logs)
     │       │  │  └─ AuditTrailViewer
     │       │  │     ├─ Filters
     │       │  │     └─ AuditLogTable
     │       │  └─ Tab (System)
     │       │     └─ SystemMonitoring
     │       │        ├─ SystemStats
     │       │        ├─ FirebaseQuotas
     │       │        └─ PerformanceMetrics
     │       └─ ...
     │
     └─ Footer
        ├─ Copyright
        ├─ Links
        └─ Version
```

### 4.2 Component Composition Patterns

#### 1. Compound Components Pattern (Wizard)

```tsx
// EstimationWizard.tsx
export function EstimationWizard({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<EstimationFormData>({});

  const context = {
    currentStep,
    setCurrentStep,
    formData,
    setFormData,
    totalSteps: 10
  };

  return (
    <WizardContext.Provider value={context}>
      <div className="wizard">{children}</div>
    </WizardContext.Provider>
  );
}

// Usage:
<EstimationWizard>
  <EstimationWizard.Progress />
  <EstimationWizard.Steps>
    <Step1_ProjectInfo />
    <Step2_FileUploads />
    {/* ... */}
  </EstimationWizard.Steps>
  <EstimationWizard.Navigation />
  <EstimationWizard.CostPreview />
</EstimationWizard>
```

#### 2. Render Props Pattern (DataTable)

```tsx
<DataTable
  data={estimations}
  columns={columns}
  renderRow={(row) => <EstimationRow data={row} />}
  renderActions={(row) => (
    <DropdownMenu>
      <DropdownMenuItem onClick={() => viewEstimation(row.id)}>
        View
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => editEstimation(row.id)}>
        Edit
      </DropdownMenuItem>
    </DropdownMenu>
  )}
/>
```

#### 3. Higher-Order Component Pattern (Protected Routes)

```tsx
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options?: { requiredRole?: UserRole }
) {
  return function ProtectedComponent(props: P) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !user) {
        router.push('/login');
      }
    }, [user, loading, router]);

    if (loading) return <Loading />;
    if (!user) return null;
    if (options?.requiredRole && user.role !== options.requiredRole) {
      return <div>Unauthorized</div>;
    }

    return <Component {...props} />;
  };
}

// Usage:
export default withAuth(DashboardPage, { requiredRole: 'estimator' });
```

---

## 5. Data Flow Architecture

### 5.1 Estimation Creation Flow (Complete)

```
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 1: User Input Collection                                       │
│─────────────────────────────────────────────────────────────────────│
│ User fills wizard steps 1-10:                                        │
│  - Project Info (part name, customer, quantities)                   │
│  - File Uploads (drawing, spec sheet, email)                        │
│  - Material Selection (grade, weight, rates)                        │
│  - Casting Process (method, core details)                           │
│  - Heat Treatment (type, required?)                                 │
│  - Surface Finishing (shot blasting)                                │
│  - Machining (operations list)                                      │
│  - Surface Treatment (coating, anodizing, etc.)                     │
│  - Testing (leak, radiography, etc.)                                │
│  - Packaging (domestic/export, transport)                           │
│                                                                      │
│ Each step:                                                           │
│  1. User changes form input                                         │
│  2. React Hook Form updates local state                             │
│  3. Zod schema validates input                                      │
│  4. If valid → Enable "Next" button                                 │
│  5. If invalid → Show error message                                 │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 2: Real-time Calculations (on each step change)                │
│─────────────────────────────────────────────────────────────────────│
│ CostPreview component listens to formData changes:                  │
│                                                                      │
│ useEffect(() => {                                                   │
│   const costs = calculatePartialCost(formData);                     │
│   setCostPreview(costs);                                            │
│ }, [formData]);                                                     │
│                                                                      │
│ calculatePartialCost():                                             │
│  - Calculates only costs for completed steps                        │
│  - Returns: {                                                       │
│      rawMaterialCost,                                               │
│      conversionCost,                                                │
│      coreCost,                                                      │
│      heatTreatmentCost,                                             │
│      shotBlastingCost,                                              │
│      machiningCost,                                                 │
│      surfaceTreatmentCost,                                          │
│      testingCost,                                                   │
│      runningTotal                                                   │
│    }                                                                │
│  - Updates CostPreview sidebar in real-time                         │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 3: Auto-save Draft (every 30 seconds)                          │
│─────────────────────────────────────────────────────────────────────│
│ DraftManager component:                                             │
│                                                                      │
│ useEffect(() => {                                                   │
│   const interval = setInterval(() => {                             │
│     if (hasUnsavedChanges) {                                        │
│       saveDraft(formData);                                          │
│     }                                                               │
│   }, 30000); // 30 seconds                                          │
│   return () => clearInterval(interval);                            │
│ }, [formData, hasUnsavedChanges]);                                 │
│                                                                      │
│ saveDraft():                                                        │
│  1. Get current user ID                                             │
│  2. Create/update Firestore document:                               │
│     /drafts/{userId}_{timestamp}                                   │
│     {                                                               │
│       userId: string,                                               │
│       estimationData: formData,                                     │
│       savedAt: serverTimestamp(),                                   │
│       currentStep: number                                           │
│     }                                                               │
│  3. Show toast: "Draft saved"                                       │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 4: File Uploads (Step 2 of wizard)                             │
│─────────────────────────────────────────────────────────────────────│
│ FileUpload component (for each file):                               │
│                                                                      │
│ 1. User selects file (drag-drop or click)                           │
│ 2. Validate file:                                                   │
│    - Type: PDF, PNG, JPG, DWG                                       │
│    - Size: < 10MB                                                   │
│ 3. If valid:                                                        │
│    a. Generate unique filename:                                     │
│       `uploads/${userId}/estimations/${estimationId}/                │
│        drawings/${timestamp}_${originalName}`                       │
│    b. Upload to Firebase Storage:                                   │
│       - Use uploadBytesResumable() for progress                     │
│       - Show progress bar (0-100%)                                  │
│    c. Get download URL                                              │
│    d. Store in formData:                                            │
│       {                                                             │
│         fileName: string,                                           │
│         fileSize: number,                                           │
│         fileType: string,                                           │
│         downloadURL: string,                                        │
│         uploadedAt: Date                                            │
│       }                                                             │
│ 4. If error:                                                        │
│    - Show error message                                             │
│    - Allow retry                                                    │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 5: Volume Category Determination (automatic)                   │
│─────────────────────────────────────────────────────────────────────│
│ When user enters:                                                   │
│  - Annual Quantity (e.g., 800 units)                                │
│  - Finished Weight (e.g., 5.7 kg)                                   │
│                                                                      │
│ Automatically calculate:                                            │
│  annualTonnage = annualQuantity × finishedWeight / 1000            │
│                = 800 × 5.7 / 1000                                   │
│                = 4.56 tonnes/year                                   │
│                                                                      │
│ Determine volume category:                                          │
│  IF annualTonnage < 2T    → 'low'                                  │
│  IF annualTonnage 2-5T    → 'moderate'                             │
│  IF annualTonnage 5-10T   → 'medium'                               │
│  IF annualTonnage > 10T   → 'high'                                 │
│                                                                      │
│ Result: volumeCategory = 'moderate'                                 │
│                                                                      │
│ This volumeCategory is used for:                                    │
│  - Conversion cost lookup                                           │
│  - Core cost lookup                                                 │
│  - Heat treatment cost lookup                                       │
│  - Overhead percentage                                              │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 6: Conversion Cost Lookup (from master data)                   │
│─────────────────────────────────────────────────────────────────────│
│ When volume category and weight are known:                          │
│                                                                      │
│ 1. Determine weight range:                                          │
│    finishedWeight = 5.7 kg                                          │
│    IF weight < 0.5     → 'less_than_0.5'                           │
│    IF weight 0.5-1     → '0.5_to_1'                                │
│    IF weight 1-5       → '1_to_5'                                  │
│    IF weight > 5       → 'greater_than_5'                          │
│                                                                      │
│    Result: weightRange = 'greater_than_5'                           │
│                                                                      │
│ 2. Lookup conversion rate from MasterDataContext:                   │
│    const rate = masterData.getConversionRate(                       │
│      volumeCategory,  // 'moderate'                                │
│      weightRange      // 'greater_than_5'                           │
│    );                                                               │
│                                                                      │
│    Retrieves from Firestore:                                        │
│    /masterData/conversionCosts/{matrixId}                           │
│    where volumeCategory === 'moderate'                              │
│      and weightRange === 'greater_than_5'                           │
│                                                                      │
│    Returns: ratePerKg = ₹120/kg                                     │
│                                                                      │
│ 3. Calculate conversion cost:                                       │
│    conversionCost = finishedWeight × ratePerKg                      │
│                   = 5.7 kg × ₹120/kg                                │
│                   = ₹684                                            │
│                                                                      │
│ 4. Apply geometry premium (if core required):                       │
│    IF coreRequired = true                                           │
│      conversionCost += (finishedWeight × ₹30/kg)                   │
│      conversionCost = ₹684 + (5.7 × ₹30)                           │
│      conversionCost = ₹684 + ₹171                                  │
│      conversionCost = ₹855                                          │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 7: Machining Operations (dynamic list)                         │
│─────────────────────────────────────────────────────────────────────│
│ User can add multiple machining operations:                         │
│                                                                      │
│ Operations list state:                                              │
│  const [operations, setOperations] = useState<MachiningOperation[]>│
│                                                                      │
│ For each operation:                                                 │
│  {                                                                  │
│    id: uuid(),                                                      │
│    machineType: 'VTL2',              // Selected from dropdown      │
│    setupTime: 45,                     // minutes                    │
│    cycleTime: 8,                      // minutes                    │
│    batchQty: 150,                     // units                      │
│    hourlyRate: 600,                   // ₹/hr                       │
│    fixtureCost: 5000,                 // ₹                          │
│    operationDescription: 'Facing',                                  │
│    operationCost: 0                   // Calculated                 │
│  }                                                                  │
│                                                                      │
│ Calculate operation cost:                                           │
│  operationCost = ((setupTime / batchQty) + cycleTime)              │
│                  × (hourlyRate / 60)                                │
│                  + (fixtureCost / batchQty)                         │
│                                                                      │
│  Example:                                                           │
│  operationCost = ((45 / 150) + 8) × (600 / 60)                     │
│                  + (5000 / 150)                                     │
│                = (0.3 + 8) × 10 + 33.33                            │
│                = 83 + 33.33                                         │
│                = ₹116.33                                            │
│                                                                      │
│ Total machining cost:                                               │
│  machiningCost = operations.reduce((sum, op) =>                    │
│    sum + op.operationCost, 0)                                      │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 8: Final Calculation (on submit)                               │
│─────────────────────────────────────────────────────────────────────│
│ User clicks "Submit" on last wizard step.                           │
│                                                                      │
│ Calculation Orchestrator executes:                                  │
│                                                                      │
│ const costBreakdown = calculateTotalCost(formData);                 │
│                                                                      │
│ This runs all calculation modules in sequence:                      │
│  1. Raw Material Cost      = ₹2,394                                │
│  2. Conversion Cost         = ₹855                                 │
│  3. Core Cost               = ₹32                                  │
│  4. Heat Treatment Cost     = ₹171                                 │
│  5. Shot Blasting Cost      = ₹114                                 │
│  6. Machining Cost          = ₹178                                 │
│  7. Surface Treatment Cost  = ₹0 (not required)                    │
│  8. Testing Cost            = ₹42                                  │
│  ─────────────────────────────                                     │
│  Subtotal                   = ₹3,786                               │
│                                                                      │
│  9. Scrap Allowance (4%)    = ₹145                                 │
│  ─────────────────────────────                                     │
│  After Scrap Subtotal       = ₹3,931                               │
│                                                                      │
│  10. Overhead (12%)         = ₹472                                 │
│  ─────────────────────────────                                     │
│  After Overhead Subtotal    = ₹4,403                               │
│                                                                      │
│  11. Inventory Carrying     = ₹145                                 │
│  12. Packaging Cost         = ₹40                                  │
│  13. Transportation Cost    = ₹114                                 │
│  ─────────────────────────────                                     │
│  TOTAL COST PER UNIT        = ₹4,702                               │
│                                                                      │
│ Returns full CostBreakdown object with all line items.              │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 9: Save to Firestore                                           │
│─────────────────────────────────────────────────────────────────────│
│ Create Estimation document:                                         │
│                                                                      │
│ const estimationRef = doc(                                          │
│   firestore,                                                        │
│   'estimations',                                                    │
│   estimationId  // Auto-generated or custom                         │
│ );                                                                  │
│                                                                      │
│ const estimationData: Estimation = {                                │
│   id: estimationId,                                                 │
│   userId: currentUser.uid,                                          │
│   status: 'completed',                                              │
│   projectInfo: { ... },                                             │
│   uploads: { ... },                                                 │
│   materialSelection: { ... },                                       │
│   castingProcess: { ... },                                          │
│   heatTreatment: { ... },                                           │
│   surfaceFinishing: { ... },                                        │
│   machining: { ... },                                               │
│   surfaceTreatment: [...],                                          │
│   testing: { ... },                                                 │
│   criticality: { ... },                                             │
│   packaging: { ... },                                               │
│   costBreakdown: { ... },                                           │
│   createdAt: serverTimestamp(),                                     │
│   updatedAt: serverTimestamp()                                      │
│ };                                                                  │
│                                                                      │
│ await setDoc(estimationRef, estimationData);                        │
│                                                                      │
│ Firestore structure:                                                │
│  /estimations/{estimationId}                                        │
│    - All fields above                                               │
│    - Indexed by: userId, status, createdAt                          │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────────┐
│ STEP 10: Generate Quote                                             │
│─────────────────────────────────────────────────────────────────────│
│ After estimation is saved, user clicks "Generate Quote":            │
│                                                                      │
│ 1. Create Quote Reference Number:                                   │
│    quoteRef = `QT-${YYYY}-${MM}-${counter.toString().padStart(4,'0')}`│
│    Example: QT-2025-10-0042                                         │
│                                                                      │
│ 2. Calculate Category Summary:                                      │
│    categorySummary = {                                              │
│      materialCost: rawMaterialCost,                                 │
│      materialCostPercentage: (rawMaterialCost / total) × 100,      │
│      manufacturingCost: sum(conversion, core, HT, blasting,        │
│                              machining),                            │
│      manufacturingCostPercentage: ...,                              │
│      qualityServiceCost: sum(testing),                              │
│      qualityServiceCostPercentage: ...,                             │
│      logisticsCost: sum(packaging, transport),                      │
│      logisticsCostPercentage: ...                                   │
│    }                                                                │
│                                                                      │
│ 3. Calculate Volume Impact (sensitivity analysis):                  │
│    volumeImpact = [                                                 │
│      {                                                              │
│        volume: 400,  // 50% of current                             │
│        costPerUnit: recalculateCost(400),                           │
│        changePercentage: +18%                                       │
│      },                                                             │
│      {                                                              │
│        volume: 800,  // Current volume                             │
│        costPerUnit: currentCost,                                    │
│        changePercentage: 0%                                         │
│      },                                                             │
│      {                                                              │
│        volume: 1600, // 200% of current                            │
│        costPerUnit: recalculateCost(1600),                          │
│        changePercentage: -11%                                       │
│      }                                                              │
│    ]                                                                │
│                                                                      │
│ 4. Initialize Approval Workflow:                                    │
│    const totalCost = costBreakdown.totalCostPerUnit;                │
│    const approvals: Approval[] = [];                                │
│                                                                      │
│    IF totalCost < ₹10,000:                                          │
│      // Self-approval (Estimator only)                              │
│      approvals.push({                                               │
│        approverId: currentUser.uid,                                 │
│        approverRole: 'estimator',                                   │
│        status: 'approved',                                          │
│        timestamp: new Date()                                        │
│      });                                                            │
│                                                                      │
│    ELSE IF totalCost < ₹50,000:                                     │
│      // Estimator + Sales Manager                                   │
│      approvals.push(                                                │
│        { approverId: currentUser.uid, role: 'estimator',           │
│          status: 'approved', timestamp: new Date() },               │
│        { approverId: salesManagerId, role: 'sales_manager',        │
│          status: 'pending' }                                        │
│      );                                                             │
│                                                                      │
│    ELSE:                                                            │
│      // Estimator + Sales Manager + Business Head                   │
│      approvals.push(                                                │
│        { approverId: currentUser.uid, role: 'estimator',           │
│          status: 'approved', timestamp: new Date() },               │
│        { approverId: salesManagerId, role: 'sales_manager',        │
│          status: 'pending' },                                       │
│        { approverId: businessHeadId, role: 'business_head',        │
│          status: 'pending' }                                        │
│      );                                                             │
│                                                                      │
│ 5. Create Quote Document:                                           │
│    const quoteData: Quote = {                                       │
│      id: quoteId,                                                   │
│      quoteRef: quoteRef,                                            │
│      estimationId: estimationId,                                    │
│      userId: currentUser.uid,                                       │
│      status: totalCost < ₹10,000                                    │
│               ? 'approved'                                          │
│               : 'pending_approval',                                 │
│      validity: addDays(new Date(), 30),  // 30 days                │
│      costBreakdown: costBreakdown,                                  │
│      categorySummary: categorySummary,                              │
│      volumeImpact: volumeImpact,                                    │
│      approvals: approvals,                                          │
│      createdAt: serverTimestamp(),                                  │
│      updatedAt: serverTimestamp()                                   │
│    };                                                               │
│                                                                      │
│    await setDoc(doc(firestore, 'quotes', quoteId), quoteData);     │
│                                                                      │
│ 6. Trigger notification (if approval required):                     │
│    IF status === 'pending_approval':                                │
│      await sendNotification({                                       │
│        userId: nextApproverId,                                      │
│        type: 'quote_approval_request',                              │
│        title: 'Quote Approval Required',                            │
│        message: `Quote ${quoteRef} requires your approval`,        │
│        quoteId: quoteId                                             │
│      });                                                            │
│                                                                      │
│ 7. Navigate to Quote Detail page:                                   │
│    router.push(`/dashboard/quotes/${quoteId}`);                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 5.2 State Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                       USER INTERACTIONS                           │
│  - Click, Type, Select, Upload, Submit                            │
└───────────────────────────┬──────────────────────────────────────┘
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│                       UI EVENTS                                   │
│  - onChange, onClick, onSubmit, onDrop                            │
└───────────────────────────┬──────────────────────────────────────┘
                            ↓
              ┌─────────────┴─────────────┐
              ↓                           ↓
┌──────────────────────┐      ┌──────────────────────┐
│   LOCAL STATE        │      │   GLOBAL STATE       │
│   (useState)         │      │   (Context API)      │
│                      │      │                      │
│ - Form inputs        │      │ - User session       │
│ - UI toggles         │      │ - Master data        │
│ - Loading states     │      │ - Current estimation │
│ - Modal open/close   │      │ - Notifications      │
│ - Error messages     │      │                      │
└──────┬───────────────┘      └──────┬───────────────┘
       │                              │
       └──────────────┬───────────────┘
                      ↓
┌──────────────────────────────────────────────────────────────────┐
│               BUSINESS LOGIC LAYER                                │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Validation (Zod Schemas)                                   │  │
│  │  - Schema-based validation                                 │  │
│  │  - Type coercion                                           │  │
│  │  - Custom validators                                       │  │
│  └────────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Calculations (Pure Functions)                              │  │
│  │  - Cost calculations                                       │  │
│  │  - Volume category determination                           │  │
│  │  - Rate lookups                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Data Transformation                                        │  │
│  │  - Format dates                                            │  │
│  │  - Format currency                                         │  │
│  │  - Normalize data                                          │  │
│  └────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬──────────────────────────────────────┘
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│                   SERVICE LAYER                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ estimationService                                          │  │
│  │  - createEstimation()                                      │  │
│  │  - updateEstimation()                                      │  │
│  │  - deleteEstimation()                                      │  │
│  │  - getEstimation()                                         │  │
│  │  - listEstimations()                                       │  │
│  └────────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ quoteService                                               │  │
│  │  - createQuote()                                           │  │
│  │  - approveQuote()                                          │  │
│  │  - rejectQuote()                                           │  │
│  │  - exportQuotePDF()                                        │  │
│  └────────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ masterDataService                                          │  │
│  │  - getMaterialGrades()                                     │  │
│  │  - getConversionRate()                                     │  │
│  │  - getMachineRate()                                        │  │
│  │  - updateMasterData()                                      │  │
│  └────────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ fileUploadService                                          │  │
│  │  - uploadFile()                                            │  │
│  │  - deleteFile()                                            │  │
│  │  - getDownloadURL()                                        │  │
│  └────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬──────────────────────────────────────┘
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│                   FIREBASE SDK                                    │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Firestore      │  │ Storage        │  │ Auth           │     │
│  │ - doc()        │  │ - ref()        │  │ - signIn()     │     │
│  │ - setDoc()     │  │ - uploadBytes()│  │ - signOut()    │     │
│  │ - getDoc()     │  │ - getURL()     │  │ - onAuthState()│     │
│  │ - query()      │  │ - deleteFile() │  │                │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
└───────────────────────────┬──────────────────────────────────────┘
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│                   FIREBASE BACKEND                                │
│  - Authentication (JWT)                                           │
│  - Firestore Database (NoSQL)                                     │
│  - Cloud Storage (Files)                                          │
│  - Security Rules (RBAC)                                          │
│  - Cloud Functions (Triggers)                                     │
└──────────────────────────────────────────────────────────────────┘
```

---

## 6. Type System Design

### 6.1 Core Type Definitions

#### User Types (`lib/types/user.ts`)

```typescript
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  department?: string;
  phone?: string;
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'estimator' | 'approver' | 'viewer';

export interface UserPreferences {
  defaultMargin: number;              // Default profit margin %
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
  currency: 'INR' | 'USD' | 'EUR';
}

export interface UserProfile extends User {
  // Extended user profile data
  organization?: string;
  designation?: string;
  lastLogin?: Date;
  totalEstimations?: number;
  totalQuotesApproved?: number;
}
```

#### Estimation Types (`lib/types/estimation.ts`)

```typescript
export interface Estimation {
  id: string;
  userId: string;
  status: EstimationStatus;
  projectInfo: ProjectInfo;
  uploads: EstimationUploads;
  materialSelection: MaterialSelection;
  castingProcess: CastingProcess;
  heatTreatment?: HeatTreatment;
  surfaceFinishing?: SurfaceFinishing;
  machining?: Machining;
  surfaceTreatment?: SurfaceTreatment[];
  testing?: Testing;
  criticality: Criticality;
  packaging: Packaging;
  costBreakdown: CostBreakdown;
  calculationAuditTrail: CalculationStep[];  // For debugging
  createdAt: Date;
  updatedAt: Date;
}

export type EstimationStatus = 'draft' | 'completed' | 'quoted';

export interface ProjectInfo {
  partName: string;
  drawingNumber: string;
  customerName: string;
  annualQuantity: number;           // units per year
  batchSize: number;                 // units per batch
  applicationType: string;           // e.g., "Automotive", "Aerospace"
  specialNotes?: string;
}

export interface EstimationUploads {
  drawing2D: FileUpload;
  specSheet: FileUpload;
  emailSnapshot: FileUpload;
}

export interface FileUpload {
  fileName: string;
  fileSize: number;                  // bytes
  fileType: string;                  // MIME type
  downloadURL: string;
  uploadedAt: Date;
}

export interface MaterialSelection {
  grade: MaterialGrade;
  finishedWeight: number;            // kg
  meltingLossPercentage: number;     // %
  ascastWeight: number;              // kg (calculated)
  nalcoRate: number;                 // ₹/kg
  materialMultiplier: number;        // Based on grade
  density: number;                   // g/cm³
}

export type MaterialGrade =
  | 'A356'
  | 'ALSi7Mg'
  | 'ALSi10Mg'
  | 'ALSi9Mg'
  | 'ALSi12'
  | 'LM25'
  | 'LM6';

export interface CastingProcess {
  method: CastingMethod;
  coreRequired: boolean;
  coreDetails?: CoreDetails;
  conversionCost: number;            // ₹/unit
}

export type CastingMethod = 'sand' | 'die' | 'gravity' | 'squeeze';

export interface CoreDetails {
  coreType: CoreType;
  coreWeight: number;                // kg
  complexityFactor: number;          // 1.0, 1.15, 1.25, 1.35
  coreCost: number;                  // ₹/unit
}

export type CoreType =
  | 'hot_box'
  | 'shell'
  | 'composite'
  | 'co2'
  | 'ceramic'
  | 'custom';

export interface HeatTreatment {
  required: boolean;
  treatmentType: HeatTreatmentType;
  batchSize: number;
  furnaceCapacityFactor: number;     // 0.9, 1.0, 1.25
  cost: number;                      // ₹/unit
}

export type HeatTreatmentType = 'T6' | 'T5' | 'T4' | 'custom';

export interface SurfaceFinishing {
  shotBlastingRequired: boolean;
  blastingMedia?: BlastingMedia;
  surfaceArea?: number;              // cm²
  surfaceAreaFactor?: number;        // 0.8, 1.0, 1.2
  cost: number;                      // ₹/unit
}

export type BlastingMedia =
  | 'steel_shot'
  | 'steel_grit'
  | 'aluminum_oxide'
  | 'ceramic';

export interface Machining {
  required: boolean;
  operations: MachiningOperation[];
  leakTesting?: LeakTest;
  totalCost: number;                 // ₹/unit
}

export interface MachiningOperation {
  id: string;
  machineType: string;               // e.g., "VTL2", "VMC_medium"
  setupTime: number;                 // minutes
  cycleTime: number;                 // minutes/piece
  batchQty: number;                  // units
  hourlyRate: number;                // ₹/hr
  fixtureCost: number;               // ₹ (amortized)
  operationDescription: string;
  operationCost: number;             // ₹/unit (calculated)
}

export interface SurfaceTreatment {
  type: SurfaceTreatmentType;
  configuration:
    | PowderCoatingConfig
    | AnodizingConfig
    | PaintingConfig
    | PlatingConfig;
  cost: number;                      // ₹/unit
}

export type SurfaceTreatmentType =
  | 'powder_coating'
  | 'anodizing'
  | 'painting'
  | 'plating';

export interface PowderCoatingConfig {
  color: string;
  isCustomColor: boolean;
  thickness: number;                 // microns (50-150)
  prepMethod: 'none' | 'blast' | 'chemical';
  surfaceArea: number;               // ft²
}

export interface AnodizingConfig {
  type: 'normal' | 'hard';
  color: string;
  isCustomColor: boolean;
  maskingRequired: boolean;
  surfaceArea: number;               // in²
}

export interface PaintingConfig {
  paintType: 'polyester' | 'epoxy' | 'specialty';
  numberOfCoats: number;             // 1-3
  surfaceArea: number;               // ft²
}

export interface PlatingConfig {
  platingType: 'nickel' | 'chrome' | 'gold';
  thickness: number;                 // microns (5-50)
  surfaceArea: number;               // in²
}

export interface Testing {
  leakTesting?: LeakTest;
  radiography?: Radiography;
  dyePenetrant?: DyePenetrantTest;
  chemicalTest?: ChemicalTest;
  mechanicalTest?: MechanicalTest;
  otherNDT?: OtherNDT;
  totalCost: number;                 // ₹/unit
}

export interface LeakTest {
  method: 'manual' | 'pneumatic' | 'automated';
  fixtureRequired: boolean;
  fixtureCost?: number;              // ₹ (amortized)
  cost: number;                      // ₹/unit
}

export interface Radiography {
  method: 'xray' | 'digital';
  frequency: number;                 // percentage (100, 10, etc.)
  surfaceArea: number;               // in²
  cost: number;                      // ₹/unit
}

export interface DyePenetrantTest {
  coverage: 'full' | 'partial';
  frequency: number;                 // percentage
  surfaceArea: number;               // ft²
  cost: number;                      // ₹/unit
}

export interface ChemicalTest {
  testType: 'in_house' | 'third_party' | 'batch';
  frequency: string;                 // "every_piece" | "first_last" | "batch"
  cost: number;                      // ₹/unit
}

export interface MechanicalTest {
  testType: 'tensile' | 'hardness' | 'both';
  samplingRate: number;              // percentage
  cost: number;                      // ₹/unit
}

export interface OtherNDT {
  testType: 'ultrasonic' | 'eddy_current' | 'thermal';
  cost: number;                      // ₹/unit
}

export interface Criticality {
  level: CriticalityLevel;
  scrapAllowancePercentage: number;  // 3%, 4%, or 5%
  rejectionRateCasting?: number;     // percentage
  rejectionRateMachining?: number;   // percentage
}

export type CriticalityLevel = 'high' | 'medium' | 'low';

export interface Packaging {
  type: 'domestic' | 'export';
  packagingConfig: DomesticPackaging | ExportPackaging;
  transportationMode: string;        // "within_state", "inter_state", "air", "sea"
  packagingCost: number;             // ₹/unit
  transportationCost: number;        // ₹/unit
}

export interface DomesticPackaging {
  parcelType:
    | 'corrugated_box'
    | 'corrugated_wooden_brace'
    | 'wooden_crate';
  unitsPerPackage: number;
  packageCost: number;               // ₹ per package
}

export interface ExportPackaging {
  palletType: 'euro' | 'custom';
  unitsPerPallet: number;
  destination: string;               // Country/region
  palletCost: number;                // ₹ per pallet
  regionalPremium: number;           // percentage (5-25%)
}

export interface CostBreakdown {
  // Line item costs
  rawMaterialCost: number;           // ₹/unit
  conversionCost: number;            // ₹/unit
  coreCost: number;                  // ₹/unit
  heatTreatmentCost: number;         // ₹/unit
  shotBlastingCost: number;          // ₹/unit
  machiningCost: number;             // ₹/unit
  surfaceTreatmentCost: number;      // ₹/unit
  testingCost: number;               // ₹/unit

  // Subtotals
  subtotal: number;                  // ₹/unit
  scrapAllowance: number;            // ₹/unit
  afterScrapSubtotal: number;        // ₹/unit
  overhead: number;                  // ₹/unit
  afterOverheadSubtotal: number;     // ₹/unit
  inventoryCarryingCost: number;     // ₹/unit
  packagingCost: number;             // ₹/unit
  transportationCost: number;        // ₹/unit

  // Final total
  totalCostPerUnit: number;          // ₹/unit

  // Optional (for quote)
  margin?: number;                   // ₹/unit
  marginPercentage?: number;         // %
  sellingPrice?: number;             // ₹/unit
}

export interface CalculationStep {
  step: string;
  formula: string;
  inputs: Record<string, any>;
  result: number;
  timestamp: Date;
}
```

#### Quote Types (`lib/types/quote.ts`)

```typescript
export interface Quote {
  id: string;
  quoteRef: string;                  // e.g., "QT-2025-10-0042"
  estimationId: string;              // Reference to estimation
  userId: string;                    // Creator
  status: QuoteStatus;
  validity: Date;                    // 30 days from creation
  costBreakdown: CostBreakdown;
  categorySummary: CategorySummary;
  volumeImpact: VolumeImpact[];
  approvals: Approval[];
  emailSent: boolean;
  pdfGenerated: boolean;
  pdfURL?: string;
  createdAt: Date;
  updatedAt: Date;
  sentAt?: Date;
  acceptedAt?: Date;
  rejectedAt?: Date;
}

export type QuoteStatus =
  | 'draft'
  | 'pending_approval'
  | 'approved'
  | 'sent'
  | 'accepted'
  | 'rejected'
  | 'expired';

export interface CategorySummary {
  materialCost: number;
  materialCostPercentage: number;
  manufacturingCost: number;
  manufacturingCostPercentage: number;
  qualityServiceCost: number;
  qualityServiceCostPercentage: number;
  logisticsCost: number;
  logisticsCostPercentage: number;
}

export interface VolumeImpact {
  volume: number;                    // units/year
  costPerUnit: number;               // ₹/unit
  changePercentage: number;          // % vs. current volume
  volumeCategory: VolumeCategory;
}

export interface Approval {
  approverId: string;
  approverName: string;
  approverEmail: string;
  approverRole: 'estimator' | 'sales_manager' | 'business_head';
  status: 'pending' | 'approved' | 'rejected';
  comment?: string;
  timestamp?: Date;
}
```

#### Master Data Types (`lib/types/master-data.ts`)

```typescript
export interface MaterialGradeMaster {
  id: string;
  grade: MaterialGrade;
  density: number;                   // g/cm³
  costMultiplier: number;            // 0.95, 1.0, 1.15, etc.
  typicalApplication: string;
  meltingLossRange: {
    min: number;
    max: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface ConversionCostMatrix {
  id: string;
  volumeCategory: VolumeCategory;
  weightRange: WeightRange;
  ratePerKg: number;                 // ₹/kg
  notes?: string;
  updatedAt: Date;
}

export type VolumeCategory = 'low' | 'moderate' | 'medium' | 'high';
export type WeightRange =
  | 'less_than_0.5'
  | '0.5_to_1'
  | '1_to_5'
  | 'greater_than_5';

export interface MachineRate {
  id: string;
  machineType: string;               // e.g., "TC1", "VTL2", "VMC_medium"
  machineName: string;               // Display name
  category: 'turning' | 'milling' | 'boring' | 'drilling' | 'special';
  maxDiameter: number;               // mm
  maxLength?: number;                // mm
  hourlyRate: number;                // ₹/hr
  availability: 'available' | 'limited' | 'not_available';
  updatedAt: Date;
}

export interface HeatTreatmentRateMaster {
  id: string;
  treatmentType: HeatTreatmentType;
  volumeCategory: VolumeCategory;
  ratePerKg: number;                 // ₹/kg
  typeMultiplier: number;            // 0.6, 1.0, 1.15, 1.3
  typicalTemperature: string;        // e.g., "520°C + aging"
  typicalCycle: string;              // e.g., "18-24 hours"
  updatedAt: Date;
}

export interface SurfaceTreatmentRateMaster {
  id: string;
  treatmentType: SurfaceTreatmentType;
  rateDetails: {
    baseRate: number;
    unit: 'ft²' | 'in²' | 'kg';
    premiums?: {
      customColor?: number;          // percentage
      thickCoat?: number;            // percentage
      masking?: number;              // percentage
    };
  };
  updatedAt: Date;
}

export interface TestingRateMaster {
  id: string;
  testType: string;
  method?: string;
  rateDetails: {
    baseRate: number;
    unit: 'per_part' | 'per_hour' | 'per_batch';
    setupCost?: number;
    fixtureCost?: number;
  };
  updatedAt: Date;
}

export interface NALCORateHistory {
  id: string;
  date: Date;
  aluminumPrice: number;             // ₹/kg
  source: 'NALCO' | 'LME' | 'manual';
  syncedAt: Date;
}
```

### 6.2 Type Utilities

```typescript
// lib/types/utils.ts

// Extract specific properties from type
export type PickByType<T, Value> = {
  [P in keyof T as T[P] extends Value ? P : never]: T[P]
};

// Make specific properties optional
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Make specific properties required
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// Example usage:
type EstimationFormData = PartialBy<Estimation, 'id' | 'createdAt' | 'updatedAt'>;
```

---

## 7. State Management Strategy

### 7.1 Context API Architecture

#### AuthContext (`lib/context/AuthContext.tsx`)

```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, firestore } from '@/lib/firebase/config';
import { User, UserRole } from '@/lib/types/user';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;

  // Methods
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch user profile from Firestore
        const userDocRef = doc(firestore, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          setUser({
            id: firebaseUser.uid,
            ...userDoc.data() as Omit<User, 'id'>
          });
        } else {
          // Create default user profile
          const newUser: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email!,
            displayName: firebaseUser.displayName || 'User',
            role: 'viewer', // Default role
            preferences: {
              defaultMargin: 30,
              notificationsEnabled: true,
              emailNotifications: true,
              theme: 'system',
              currency: 'INR'
            },
            createdAt: new Date(),
            updatedAt: new Date()
          };

          await setDoc(userDocRef, newUser);
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const register = async (email: string, password: string, displayName: string) => {
    try {
      setError(null);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Create user profile in Firestore
      const newUser: User = {
        id: userCredential.user.uid,
        email: email,
        displayName: displayName,
        role: 'viewer',
        preferences: {
          defaultMargin: 30,
          notificationsEnabled: true,
          emailNotifications: true,
          theme: 'system',
          currency: 'INR'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await setDoc(doc(firestore, 'users', userCredential.user.uid), newUser);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const loginWithGoogle = async () => {
    try {
      setError(null);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await firebaseSignOut(auth);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const resetPassword = async (email: string) => {
    // Implementation
  };

  const updateUserProfile = async (data: Partial<User>) => {
    // Implementation
  };

  const value: AuthContextType = {
    user,
    loading,
    error,
    login,
    register,
    loginWithGoogle,
    logout,
    resetPassword,
    updateUserProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
```

#### MasterDataContext (`lib/context/MasterDataContext.tsx`)

```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/config';
import {
  MaterialGradeMaster,
  ConversionCostMatrix,
  MachineRate,
  HeatTreatmentRateMaster,
  SurfaceTreatmentRateMaster,
  TestingRateMaster,
  VolumeCategory,
  WeightRange,
  MaterialGrade
} from '@/lib/types/master-data';

interface MasterDataContextType {
  // Data
  materialGrades: MaterialGradeMaster[];
  conversionCostMatrix: ConversionCostMatrix[];
  machineRates: MachineRate[];
  heatTreatmentRates: HeatTreatmentRateMaster[];
  surfaceTreatmentRates: SurfaceTreatmentRateMaster[];
  testingRates: TestingRateMaster[];

  // State
  loading: boolean;
  error: string | null;

  // Methods
  refetch: () => Promise<void>;
  getMaterialGrade: (grade: MaterialGrade) => MaterialGradeMaster | undefined;
  getConversionRate: (volumeCategory: VolumeCategory, weightRange: WeightRange) => number;
  getMachineRate: (machineType: string) => number;
  getHeatTreatmentRate: (treatmentType: string, volumeCategory: VolumeCategory) => number;
}

const MasterDataContext = createContext<MasterDataContextType | undefined>(undefined);

export function MasterDataProvider({ children }: { children: ReactNode }) {
  const [materialGrades, setMaterialGrades] = useState<MaterialGradeMaster[]>([]);
  const [conversionCostMatrix, setConversionCostMatrix] = useState<ConversionCostMatrix[]>([]);
  const [machineRates, setMachineRates] = useState<MachineRate[]>([]);
  const [heatTreatmentRates, setHeatTreatmentRates] = useState<HeatTreatmentRateMaster[]>([]);
  const [surfaceTreatmentRates, setSurfaceTreatmentRates] = useState<SurfaceTreatmentRateMaster[]>([]);
  const [testingRates, setTestingRates] = useState<TestingRateMaster[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMasterData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch material grades
      const materialGradesQuery = query(
        collection(firestore, 'masterData/materialGrades'),
        orderBy('grade')
      );
      const materialGradesSnapshot = await getDocs(materialGradesQuery);
      const materialGradesData = materialGradesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MaterialGradeMaster[];
      setMaterialGrades(materialGradesData);

      // Fetch conversion cost matrix
      const conversionCostsQuery = query(
        collection(firestore, 'masterData/conversionCosts')
      );
      const conversionCostsSnapshot = await getDocs(conversionCostsQuery);
      const conversionCostsData = conversionCostsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ConversionCostMatrix[];
      setConversionCostMatrix(conversionCostsData);

      // Fetch machine rates
      const machineRatesQuery = query(
        collection(firestore, 'masterData/machineRates'),
        orderBy('machineType')
      );
      const machineRatesSnapshot = await getDocs(machineRatesQuery);
      const machineRatesData = machineRatesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MachineRate[];
      setMachineRates(machineRatesData);

      // Fetch other master data...
      // (Similar pattern for heat treatment, surface treatment, testing rates)

      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMasterData();
  }, []);

  const getMaterialGrade = (grade: MaterialGrade) => {
    return materialGrades.find(mg => mg.grade === grade);
  };

  const getConversionRate = (volumeCategory: VolumeCategory, weightRange: WeightRange) => {
    const entry = conversionCostMatrix.find(
      cc => cc.volumeCategory === volumeCategory && cc.weightRange === weightRange
    );
    return entry?.ratePerKg || 0;
  };

  const getMachineRate = (machineType: string) => {
    const machine = machineRates.find(mr => mr.machineType === machineType);
    return machine?.hourlyRate || 0;
  };

  const getHeatTreatmentRate = (treatmentType: string, volumeCategory: VolumeCategory) => {
    const rate = heatTreatmentRates.find(
      ht => ht.treatmentType === treatmentType && ht.volumeCategory === volumeCategory
    );
    return rate?.ratePerKg || 0;
  };

  const value: MasterDataContextType = {
    materialGrades,
    conversionCostMatrix,
    machineRates,
    heatTreatmentRates,
    surfaceTreatmentRates,
    testingRates,
    loading,
    error,
    refetch: fetchMasterData,
    getMaterialGrade,
    getConversionRate,
    getMachineRate,
    getHeatTreatmentRate
  };

  return <MasterDataContext.Provider value={value}>{children}</MasterDataContext.Provider>;
}

export function useMasterData() {
  const context = useContext(MasterDataContext);
  if (context === undefined) {
    throw new Error('useMasterData must be used within a MasterDataProvider');
  }
  return context;
}
```

### 7.2 Custom Hooks

#### useEstimation (`hooks/use-estimation.ts`)

```typescript
import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/config';
import { Estimation } from '@/lib/types/estimation';

export function useEstimation(estimationId?: string) {
  const [estimation, setEstimation] = useState<Estimation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (estimationId) {
      loadEstimation(estimationId);
    }
  }, [estimationId]);

  const loadEstimation = async (id: string) => {
    try {
      setLoading(true);
      setError(null);

      const estimationRef = doc(firestore, 'estimations', id);
      const estimationSnap = await getDoc(estimationRef);

      if (estimationSnap.exists()) {
        setEstimation({
          id: estimationSnap.id,
          ...estimationSnap.data()
        } as Estimation);
      } else {
        setError('Estimation not found');
      }

      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const saveEstimation = async (data: Partial<Estimation>) => {
    try {
      setLoading(true);
      setError(null);

      if (estimationId) {
        // Update existing
        const estimationRef = doc(firestore, 'estimations', estimationId);
        await updateDoc(estimationRef, {
          ...data,
          updatedAt: new Date()
        });
      } else {
        // Create new
        const newEstimationRef = doc(collection(firestore, 'estimations'));
        await setDoc(newEstimationRef, {
          ...data,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }

      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const deleteEstimation = async (id: string) => {
    try {
      setLoading(true);
      setError(null);

      const estimationRef = doc(firestore, 'estimations', id);
      await deleteDoc(estimationRef);

      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  return {
    estimation,
    loading,
    error,
    loadEstimation,
    saveEstimation,
    deleteEstimation
  };
}
```

---

**[Continued in next part due to length...]**

I'll create the remaining sections now:


## 8. Routing Structure

### 8.1 Next.js 15 App Router Routes

```
/                                    # Landing page (public)
/login                               # Login page (public)
/register                            # Registration page (public)
/forgot-password                     # Password reset (public)

/dashboard                           # Dashboard home (protected)
/dashboard/estimations               # List all estimations (protected)
/dashboard/estimations/new           # Create new estimation (protected)
/dashboard/estimations/[id]          # View estimation (protected)
/dashboard/estimations/[id]/edit     # Edit estimation (protected)

/dashboard/quotes                    # List all quotes (protected)
/dashboard/quotes/[id]               # View quote (protected)
/dashboard/quotes/[id]/approve       # Approve quote (protected, role: approver)

/dashboard/masters                   # Master data overview (protected, role: admin)
/dashboard/masters/materials         # Material grades (protected, role: admin)
/dashboard/masters/conversion-costs  # Conversion cost matrix (protected, role: admin)
/dashboard/masters/machines          # Machine rates (protected, role: admin)
/dashboard/masters/heat-treatment    # HT rates (protected, role: admin)
/dashboard/masters/surface-treatment # Surface treatment rates (protected, role: admin)
/dashboard/masters/testing           # Testing rates (protected, role: admin)

/dashboard/reports                   # Reports dashboard (protected)
/dashboard/reports/cost-analysis     # Cost analysis report (protected)
/dashboard/reports/volume-trends     # Volume trends report (protected)

/dashboard/settings                  # User settings (protected)
/dashboard/settings/profile          # Profile management (protected)
/dashboard/settings/preferences      # User preferences (protected)

/dashboard/admin                     # Admin dashboard (protected, role: admin)
/dashboard/admin/users               # User management (protected, role: admin)
/dashboard/admin/audit-logs          # Audit trail (protected, role: admin)
/dashboard/admin/system              # System monitoring (protected, role: admin)

/api/auth/*                          # Auth endpoints (server)
/api/estimations/*                   # Estimation endpoints (server)
/api/quotes/*                        # Quote endpoints (server)
/api/master-data/*                   # Master data endpoints (server)
/api/nalco                           # NALCO API proxy (server)
/api/upload                          # File upload handler (server)
```

### 8.2 Route Protection

```typescript
// middleware.ts (root level)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public routes
  const publicRoutes = ['/', '/login', '/register', '/forgot-password'];
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Protected routes
  if (pathname.startsWith('/dashboard')) {
    // Check authentication (cookie/token)
    const token = request.cookies.get('auth-token');
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
```

---

## 9. Firebase Architecture

### 9.1 Firestore Database Structure

```
firestore/
├── users/
│   └── {userId}
│       ├── id: string
│       ├── email: string
│       ├── displayName: string
│       ├── role: string
│       ├── preferences: object
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── estimations/
│   └── {estimationId}
│       ├── id: string
│       ├── userId: string
│       ├── status: string
│       ├── projectInfo: object
│       ├── uploads: object
│       ├── materialSelection: object
│       ├── castingProcess: object
│       ├── heatTreatment: object
│       ├── surfaceFinishing: object
│       ├── machining: object
│       ├── surfaceTreatment: array
│       ├── testing: object
│       ├── criticality: object
│       ├── packaging: object
│       ├── costBreakdown: object
│       ├── calculationAuditTrail: array
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── drafts/
│   └── {draftId}
│       ├── userId: string
│       ├── estimationData: object
│       ├── currentStep: number
│       └── savedAt: timestamp
│
├── quotes/
│   └── {quoteId}
│       ├── id: string
│       ├── quoteRef: string
│       ├── estimationId: string
│       ├── userId: string
│       ├── status: string
│       ├── validity: timestamp
│       ├── costBreakdown: object
│       ├── categorySummary: object
│       ├── volumeImpact: array
│       ├── approvals: array
│       ├── emailSent: boolean
│       ├── pdfGenerated: boolean
│       ├── pdfURL: string
│       ├── createdAt: timestamp
│       ├── updatedAt: timestamp
│       ├── sentAt: timestamp
│       ├── acceptedAt: timestamp
│       └── rejectedAt: timestamp
│
├── masterData/
│   ├── materialGrades/
│   │   └── {gradeId}
│   │       ├── grade: string
│   │       ├── density: number
│   │       ├── costMultiplier: number
│   │       ├── typicalApplication: string
│   │       └── updatedAt: timestamp
│   │
│   ├── conversionCosts/
│   │   └── {matrixId}
│   │       ├── volumeCategory: string
│   │       ├── weightRange: string
│   │       ├── ratePerKg: number
│   │       └── updatedAt: timestamp
│   │
│   ├── machineRates/
│   │   └── {machineId}
│   │       ├── machineType: string
│   │       ├── machineName: string
│   │       ├── category: string
│   │       ├── maxDiameter: number
│   │       ├── hourlyRate: number
│   │       └── updatedAt: timestamp
│   │
│   ├── heatTreatmentRates/
│   ├── surfaceTreatmentRates/
│   └── testingRates/
│
├── auditLogs/
│   └── {logId}
│       ├── userId: string
│       ├── action: string
│       ├── collection: string
│       ├── documentId: string
│       ├── changes: object
│       └── timestamp: timestamp
│
└── notifications/
    └── {notificationId}
        ├── userId: string
        ├── type: string
        ├── title: string
        ├── message: string
        ├── read: boolean
        └── createdAt: timestamp
```

### 9.2 Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    function hasRole(role) {
      return isAuthenticated() &&
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == role;
    }
    
    function isAdmin() {
      return hasRole('admin');
    }
    
    function isApprover() {
      return hasRole('approver') || hasRole('admin');
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isOwner(userId) || isAdmin();
      allow delete: if isAdmin();
    }
    
    // Estimations collection
    match /estimations/{estimationId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isOwner(resource.data.userId) || isAdmin();
      allow delete: if isOwner(resource.data.userId) || isAdmin();
    }
    
    // Drafts collection
    match /drafts/{draftId} {
      allow read: if isOwner(resource.data.userId);
      allow write: if isAuthenticated();
    }
    
    // Quotes collection
    match /quotes/{quoteId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isOwner(resource.data.userId) || isApprover() || isAdmin();
      allow delete: if isAdmin();
    }
    
    // Master data collections
    match /masterData/{document=**} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }
    
    // Audit logs
    match /auditLogs/{logId} {
      allow read: if isAdmin();
      allow write: if isAuthenticated();
    }
    
    // Notifications
    match /notifications/{notificationId} {
      allow read: if isOwner(resource.data.userId);
      allow write: if isAuthenticated();
    }
  }
}
```

### 9.3 Firebase Storage Structure

```
storage/
├── uploads/
│   └── {userId}/
│       ├── estimations/
│       │   └── {estimationId}/
│       │       ├── drawings/
│       │       │   └── 2d-drawing_{timestamp}.pdf
│       │       ├── specs/
│       │       │   └── spec-sheet_{timestamp}.pdf
│       │       └── emails/
│       │           └── email-snapshot_{timestamp}.png
│       └── profile/
│           └── avatar.jpg
│
├── quotes/
│   └── {quoteId}/
│       └── quote_{quoteRef}.pdf
│
└── company/
    ├── logo/
    │   └── company-logo.png
    └── templates/
        └── quote-template.pdf
```

### 9.4 Firebase Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    function isAdmin() {
      return request.auth.token.role == 'admin';
    }
    
    function isValidImage() {
      return request.resource.contentType.matches('image/.*');
    }
    
    function isValidPDF() {
      return request.resource.contentType == 'application/pdf';
    }
    
    function isUnder10MB() {
      return request.resource.size < 10 * 1024 * 1024;
    }
    
    // User uploads
    match /uploads/{userId}/{allPaths=**} {
      allow read: if isAuthenticated();
      allow write: if isOwner(userId) && isUnder10MB();
    }
    
    // Quote PDFs
    match /quotes/{quoteId}/{fileName} {
      allow read: if isAuthenticated();
      allow write: if isAuthenticated() && isValidPDF() && isUnder10MB();
    }
    
    // Company files
    match /company/{allPaths=**} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }
  }
}
```

### 9.5 Firebase Cloud Functions

```typescript
// functions/src/index.ts

import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

// Trigger: On Estimation Create
export const onEstimationCreate = functions.firestore
  .document('estimations/{estimationId}')
  .onCreate(async (snap, context) => {
    const estimation = snap.data();
    
    // Create audit log
    await admin.firestore().collection('auditLogs').add({
      userId: estimation.userId,
      action: 'CREATE',
      collection: 'estimations',
      documentId: context.params.estimationId,
      changes: estimation,
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });
    
    // Send notification
    await admin.firestore().collection('notifications').add({
      userId: estimation.userId,
      type: 'estimation_created',
      title: 'Estimation Created',
      message: `Estimation for ${estimation.projectInfo.partName} has been created`,
      read: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
  });

// Trigger: On Quote Approval
export const onQuoteApprove = functions.firestore
  .document('quotes/{quoteId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    
    // Check if status changed to approved
    if (before.status !== 'approved' && after.status === 'approved') {
      // Generate PDF
      // Send email
      // Create notification
    }
  });

// Scheduled: Sync NALCO Rates (daily at 9 AM)
export const syncNalcoRates = functions.pubsub
  .schedule('0 9 * * *')
  .timeZone('Asia/Kolkata')
  .onRun(async (context) => {
    // Fetch NALCO rates from API
    // Update masterData/nalcoRates
  });

// HTTPS: Send Quote Email
export const sendQuoteEmail = functions.https
  .onCall(async (data, context) => {
    // Check authentication
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    
    // Send email using SendGrid or similar
    // Return success
  });
```

---

## 10. API Design

### 10.1 REST API Endpoints

#### Estimations API

```
GET    /api/estimations              # List estimations (with pagination)
POST   /api/estimations              # Create new estimation
GET    /api/estimations/:id          # Get estimation by ID
PUT    /api/estimations/:id          # Update estimation
DELETE /api/estimations/:id          # Delete estimation

GET    /api/estimations/drafts       # List drafts
POST   /api/estimations/drafts       # Save draft
DELETE /api/estimations/drafts/:id   # Delete draft
```

#### Quotes API

```
GET    /api/quotes                   # List quotes (with pagination)
POST   /api/quotes                   # Create quote from estimation
GET    /api/quotes/:id               # Get quote by ID
PUT    /api/quotes/:id               # Update quote
DELETE /api/quotes/:id               # Delete quote

POST   /api/quotes/:id/approve       # Approve quote
POST   /api/quotes/:id/reject        # Reject quote
GET    /api/quotes/:id/pdf           # Download quote PDF
POST   /api/quotes/:id/email         # Email quote to customer
```

#### Master Data API

```
GET    /api/master-data/materials           # List material grades
POST   /api/master-data/materials           # Create material grade
PUT    /api/master-data/materials/:id       # Update material grade
DELETE /api/master-data/materials/:id       # Delete material grade

GET    /api/master-data/conversion-costs    # Get conversion cost matrix
PUT    /api/master-data/conversion-costs    # Update conversion cost matrix

GET    /api/master-data/machines            # List machine rates
POST   /api/master-data/machines            # Create machine rate
PUT    /api/master-data/machines/:id        # Update machine rate
DELETE /api/master-data/machines/:id        # Delete machine rate

GET    /api/nalco                           # Get current NALCO rate
```

### 10.2 API Request/Response Examples

#### Create Estimation

```typescript
// POST /api/estimations
// Request
{
  "projectInfo": {
    "partName": "Gear Housing",
    "drawingNumber": "GH-2024-001",
    "customerName": "ABC Motors",
    "annualQuantity": 800,
    "batchSize": 150,
    "applicationType": "Automotive"
  },
  "materialSelection": {
    "grade": "A356",
    "finishedWeight": 5.7,
    "meltingLossPercentage": 5,
    "nalcoRate": 350
  },
  // ... other fields
}

// Response (201 Created)
{
  "success": true,
  "data": {
    "id": "est_12345",
    "status": "completed",
    "costBreakdown": {
      "totalCostPerUnit": 4702,
      // ... other costs
    },
    "createdAt": "2025-10-15T10:30:00Z"
  }
}
```

#### List Estimations (with pagination)

```typescript
// GET /api/estimations?page=1&limit=20&status=completed&sort=createdAt:desc

// Response (200 OK)
{
  "success": true,
  "data": {
    "estimations": [
      {
        "id": "est_12345",
        "projectInfo": {
          "partName": "Gear Housing",
          "customerName": "ABC Motors"
        },
        "status": "completed",
        "costBreakdown": {
          "totalCostPerUnit": 4702
        },
        "createdAt": "2025-10-15T10:30:00Z"
      },
      // ... more estimations
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 98,
      "itemsPerPage": 20
    }
  }
}
```

---

## 11. Authentication Flow

### 11.1 Email/Password Authentication

```
┌────────────────────────────────────────────────────────────┐
│ 1. User enters email and password                          │
│    ↓                                                        │
│ 2. Client validates input (Zod schema)                     │
│    ↓                                                        │
│ 3. Call Firebase Auth signInWithEmailAndPassword()         │
│    ↓                                                        │
│ 4. Firebase validates credentials                          │
│    ├─ Success: Returns JWT token                           │
│    └─ Failure: Returns error (wrong password, etc.)        │
│    ↓                                                        │
│ 5. On success:                                             │
│    a. Token stored in memory (AuthContext)                 │
│    b. Fetch user profile from Firestore (/users/{uid})     │
│    c. Store user in AuthContext                            │
│    d. Redirect to /dashboard                               │
│    ↓                                                        │
│ 6. Token automatically refreshed by Firebase SDK           │
│    ↓                                                        │
│ 7. On logout:                                              │
│    a. Call Firebase Auth signOut()                         │
│    b. Clear AuthContext                                    │
│    c. Redirect to /login                                   │
└────────────────────────────────────────────────────────────┘
```

### 11.2 Google OAuth Authentication

```
┌────────────────────────────────────────────────────────────┐
│ 1. User clicks "Sign in with Google"                       │
│    ↓                                                        │
│ 2. Client calls signInWithPopup(GoogleAuthProvider)        │
│    ↓                                                        │
│ 3. Google OAuth popup opens                                │
│    ↓                                                        │
│ 4. User grants permissions                                 │
│    ↓                                                        │
│ 5. Firebase returns user credentials                       │
│    ↓                                                        │
│ 6. Check if user exists in Firestore                       │
│    ├─ If exists: Load user profile                         │
│    └─ If not: Create new user profile with default role    │
│    ↓                                                        │
│ 7. Store user in AuthContext                               │
│    ↓                                                        │
│ 8. Redirect to /dashboard                                  │
└────────────────────────────────────────────────────────────┘
```

### 11.3 Role-Based Access Control (RBAC)

```typescript
// Role hierarchy
type UserRole = 'admin' | 'estimator' | 'approver' | 'viewer';

// Permissions matrix
const PERMISSIONS = {
  admin: ['*'], // All permissions
  estimator: [
    'estimations:create',
    'estimations:read',
    'estimations:update',
    'estimations:delete',
    'quotes:create',
    'quotes:read',
  ],
  approver: [
    'estimations:read',
    'quotes:read',
    'quotes:approve',
    'quotes:reject',
  ],
  viewer: [
    'estimations:read',
    'quotes:read',
  ],
};

// Authorization check
function hasPermission(user: User, permission: string): boolean {
  const userPermissions = PERMISSIONS[user.role];
  return userPermissions.includes('*') || userPermissions.includes(permission);
}

// Usage in components
if (hasPermission(user, 'quotes:approve')) {
  // Show approve button
}
```

---

## 12. File Upload Flow

### 12.1 Upload Process

```
┌────────────────────────────────────────────────────────────┐
│ 1. User selects file (drag-drop or click)                  │
│    ↓                                                        │
│ 2. Client validates file                                   │
│    - File type: PDF, PNG, JPG, DWG                         │
│    - File size: < 10MB                                     │
│    - File name: sanitize special characters                │
│    ↓                                                        │
│ 3. If valid:                                               │
│    a. Generate unique storage path:                        │
│       uploads/{userId}/estimations/{estimationId}/         │
│       drawings/{timestamp}_{originalName}                  │
│    b. Create Firebase Storage reference                    │
│    c. Upload file using uploadBytesResumable()             │
│    ↓                                                        │
│ 4. During upload:                                          │
│    - Listen to progress events                             │
│    - Update progress bar (0-100%)                          │
│    - Show upload status (uploading...)                     │
│    ↓                                                        │
│ 5. On upload complete:                                     │
│    a. Get download URL from Storage                        │
│    b. Create FileUpload object:                            │
│       {                                                    │
│         fileName: string,                                  │
│         fileSize: number,                                  │
│         fileType: string,                                  │
│         downloadURL: string,                               │
│         uploadedAt: Date                                   │
│       }                                                    │
│    c. Store in form data                                   │
│    d. Show success message                                 │
│    ↓                                                        │
│ 6. If upload fails:                                        │
│    - Show error message                                    │
│    - Allow retry                                           │
│    - Clean up partial uploads                              │
└────────────────────────────────────────────────────────────┘
```

### 12.2 File Upload Component

```typescript
// components/shared/FileUpload.tsx

interface FileUploadProps {
  accept: string; // e.g., '.pdf,.png,.jpg'
  maxSize: number; // in bytes
  onUploadComplete: (fileData: FileUpload) => void;
  label: string;
}

export function FileUpload({ accept, maxSize, onUploadComplete, label }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const handleFileSelect = async (file: File) => {
    // Validate file
    if (file.size > maxSize) {
      setError(`File size must be less than ${maxSize / 1024 / 1024}MB`);
      return;
    }
    
    // Upload to Firebase Storage
    setUploading(true);
    setError(null);
    
    try {
      const storagePath = `uploads/${userId}/estimations/${estimationId}/drawings/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, storagePath);
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(progress);
        },
        (error) => {
          setError(error.message);
          setUploading(false);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          const fileData: FileUpload = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type,
            downloadURL: downloadURL,
            uploadedAt: new Date()
          };
          
          onUploadComplete(fileData);
          setUploading(false);
          setProgress(0);
        }
      );
    } catch (err: any) {
      setError(err.message);
      setUploading(false);
    }
  };
  
  return (
    <div>
      {/* File upload UI */}
    </div>
  );
}
```

---

## 13. Calculation Engine Architecture

### 13.1 Calculation Orchestrator

```typescript
// lib/utils/calculations/orchestrator.ts

export function calculateTotalCost(estimation: Estimation): CostBreakdown {
  // 1. Raw Material Cost
  const rawMaterialCost = calculateRawMaterialCost({
    finishedWeight: estimation.materialSelection.finishedWeight,
    meltingLossPercentage: estimation.materialSelection.meltingLossPercentage,
    nalcoRate: estimation.materialSelection.nalcoRate,
    materialMultiplier: estimation.materialSelection.materialMultiplier
  });
  
  // 2. Conversion Cost
  const annualTonnage = calculateAnnualTonnage(
    estimation.projectInfo.annualQuantity,
    estimation.materialSelection.finishedWeight
  );
  const volumeCategory = determineVolumeCategory(annualTonnage);
  const weightRange = determineWeightRange(estimation.materialSelection.finishedWeight);
  
  const conversionCost = calculateConversionCost({
    weight: estimation.materialSelection.finishedWeight,
    volumeCategory: volumeCategory,
    weightRange: weightRange,
    coreRequired: estimation.castingProcess.coreRequired
  });
  
  // 3. Core Cost
  const coreCost = estimation.castingProcess.coreRequired
    ? calculateCoreCost({
        coreWeight: estimation.castingProcess.coreDetails!.coreWeight,
        coreType: estimation.castingProcess.coreDetails!.coreType,
        annualCoreTonnage: calculateAnnualCoreTonnage(
          estimation.projectInfo.annualQuantity,
          estimation.castingProcess.coreDetails!.coreWeight
        ),
        complexityFactor: estimation.castingProcess.coreDetails!.complexityFactor
      })
    : 0;
  
  // 4. Heat Treatment Cost
  const heatTreatmentCost = estimation.heatTreatment?.required
    ? calculateHeatTreatmentCost({
        componentWeight: estimation.materialSelection.finishedWeight,
        treatmentType: estimation.heatTreatment.treatmentType,
        volumeCategory: volumeCategory,
        batchSize: estimation.projectInfo.batchSize
      })
    : 0;
  
  // 5. Shot Blasting Cost
  const shotBlastingCost = estimation.surfaceFinishing?.shotBlastingRequired
    ? calculateShotBlastingCost({
        componentWeight: estimation.materialSelection.finishedWeight,
        blastingMedia: estimation.surfaceFinishing.blastingMedia!,
        volumeCategory: volumeCategory,
        surfaceArea: estimation.surfaceFinishing.surfaceArea
      })
    : 0;
  
  // 6. Machining Cost
  const machiningCost = estimation.machining?.required
    ? calculateMachiningCost({
        operations: estimation.machining.operations
      })
    : 0;
  
  // 7. Surface Treatment Cost
  const surfaceTreatmentCost = estimation.surfaceTreatment
    ? calculateSurfaceTreatmentCost({
        treatments: estimation.surfaceTreatment
      })
    : 0;
  
  // 8. Testing Cost
  const testingCost = estimation.testing
    ? calculateTestingCost({
        tests: estimation.testing
      })
    : 0;
  
  // Subtotal
  const subtotal =
    rawMaterialCost +
    conversionCost +
    coreCost +
    heatTreatmentCost +
    shotBlastingCost +
    machiningCost +
    surfaceTreatmentCost +
    testingCost;
  
  // 9. Scrap Allowance
  const scrapAllowance = calculateScrapAllowance({
    subtotalCost: subtotal,
    criticalityLevel: estimation.criticality.level,
    geometryComplexity: estimation.castingProcess.coreRequired ? 'complex' : 'simple'
  });
  
  const afterScrapSubtotal = subtotal + scrapAllowance;
  
  // 10. Overhead
  const overhead = calculateOverhead({
    costAfterScrap: afterScrapSubtotal,
    volumeCategory: volumeCategory,
    isRepeatOrder: false
  });
  
  const afterOverheadSubtotal = afterScrapSubtotal + overhead;
  
  // 11. Inventory Carrying Cost
  const inventoryCarryingCost = calculateInventoryCost({
    wipCost: afterOverheadSubtotal * 0.5,
    rmCost: rawMaterialCost,
    fgCost: afterOverheadSubtotal
  });
  
  // 12. Packaging Cost
  const packagingCost = calculatePackagingCost({
    packagingType: estimation.packaging.type,
    weight: estimation.materialSelection.finishedWeight,
    unitsPerPackage: estimation.packaging.type === 'domestic'
      ? (estimation.packaging.packagingConfig as DomesticPackaging).unitsPerPackage
      : (estimation.packaging.packagingConfig as ExportPackaging).unitsPerPallet
  });
  
  // 13. Transportation Cost
  const transportationCost = calculateTransportationCost({
    totalWeight: estimation.materialSelection.finishedWeight * estimation.projectInfo.annualQuantity,
    transportMode: estimation.packaging.transportationMode,
    destination: estimation.packaging.type === 'export'
      ? (estimation.packaging.packagingConfig as ExportPackaging).destination
      : 'domestic'
  });
  
  // Total Cost Per Unit
  const totalCostPerUnit =
    afterOverheadSubtotal +
    inventoryCarryingCost +
    packagingCost +
    transportationCost;
  
  return {
    rawMaterialCost,
    conversionCost,
    coreCost,
    heatTreatmentCost,
    shotBlastingCost,
    machiningCost,
    surfaceTreatmentCost,
    testingCost,
    subtotal,
    scrapAllowance,
    afterScrapSubtotal,
    overhead,
    afterOverheadSubtotal,
    inventoryCarryingCost,
    packagingCost,
    transportationCost,
    totalCostPerUnit
  };
}
```

### 13.2 Individual Calculation Modules

Each calculation is a pure function that takes specific inputs and returns a cost value.

```typescript
// lib/utils/calculations/rawMaterial.ts

export function calculateRawMaterialCost(params: {
  finishedWeight: number;
  meltingLossPercentage: number;
  nalcoRate: number;
  materialMultiplier: number;
}): number {
  const { finishedWeight, meltingLossPercentage, nalcoRate, materialMultiplier } = params;
  
  // Calculate as-cast weight
  const ascastWeight = finishedWeight * (1 + meltingLossPercentage / 100);
  
  // Calculate cost
  const cost = ascastWeight * nalcoRate * materialMultiplier;
  
  return Math.round(cost * 100) / 100; // Round to 2 decimal places
}
```

---

## 14. Performance & Optimization

### 14.1 Optimization Strategies

1. **Code Splitting**
   - Use dynamic imports for heavy components
   - Lazy load charts and PDF libraries

2. **Caching**
   - Cache master data in Context (refetch manually)
   - Use React Query for server state

3. **Pagination**
   - Paginate lists (20 items per page)
   - Cursor-based pagination in Firestore

4. **Image Optimization**
   - Use Next.js Image component
   - Compress uploads before storage

5. **Bundle Size**
   - Tree-shake unused code
   - Analyze bundle with webpack-bundle-analyzer

6. **Memoization**
   - useMemo for expensive calculations
   - useCallback for event handlers

---

## 15. Security Architecture

### 15.1 Security Layers

1. **Client-Side**
   - Input validation (Zod)
   - XSS prevention (React escaping)
   - CSRF tokens

2. **Firebase Security Rules**
   - RBAC for Firestore
   - Storage access control

3. **API Routes**
   - Authentication checks
   - Rate limiting
   - Input sanitization

---

## 16. Testing Strategy

### 16.1 Test Pyramid

```
              E2E Tests (Playwright)
              - User flows
              - Critical paths
             ▲
            ││
           ││││
          │││││
         Integration Tests (Testing Library)
         - Component interactions
         - Form submissions
        ▲
       ││││││
      │││││││││
     │││││││││││
    Unit Tests (Jest)
    - Pure functions
    - Utilities
    - Calculations
```

---

## 17. Deployment Architecture

### 17.1 Deployment Pipeline

```
┌──────────────────────────────────────────────────┐
│ 1. Developer pushes code to GitHub               │
│    ↓                                              │
│ 2. GitHub Actions triggers CI/CD                 │
│    ↓                                              │
│ 3. Run tests (unit, integration, e2e)            │
│    ├─ Success: Continue                          │
│    └─ Failure: Stop and notify                   │
│    ↓                                              │
│ 4. Build Next.js app (next build)                │
│    ↓                                              │
│ 5. Deploy to Vercel (automatic)                  │
│    - Edge Functions                              │
│    - Static Assets to CDN                        │
│    ↓                                              │
│ 6. Deploy Firebase (manual/scheduled)            │
│    - Firestore Rules (firebase deploy --only firestore:rules)
│    - Cloud Functions (firebase deploy --only functions)
│    - Storage Rules (firebase deploy --only storage)
│    ↓                                              │
│ 7. Run smoke tests on production                 │
│    ↓                                              │
│ 8. Notify team (Slack/Email)                     │
└──────────────────────────────────────────────────┘
```

---

## Conclusion

This architecture provides a comprehensive blueprint for building a scalable, maintainable, and secure Estimation Costing Application using Next.js 15, TypeScript, and Firebase.

Key architectural decisions:
- **Client-side architecture** with Next.js 15 App Router
- **Firebase backend** for serverless scalability
- **Type-safe codebase** with TypeScript strict mode
- **Component-based UI** with shadcn/ui
- **Context API** for state management
- **Modular calculation engine** with pure functions
- **Security-first approach** with Firebase rules
- **Performance optimization** built-in from the start

The architecture is designed to be:
- **Scalable**: Firebase auto-scales with usage
- **Maintainable**: Clear separation of concerns
- **Type-safe**: TypeScript throughout
- **Testable**: Pure functions and component isolation
- **Secure**: Multi-layer security (client, rules, API)
- **Fast**: Optimized bundle size and lazy loading

Total Lines: ~2600 lines

