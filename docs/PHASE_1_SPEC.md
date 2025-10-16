# Phase 1 Detailed Specification
## Project Setup & Core Infrastructure

> **Version:** 1.0
> **Duration:** 2 weeks
> **Priority:** Critical
> **Dependencies:** None
> **Last Updated:** October 15, 2025

---

## Table of Contents

1. [Overview](#overview)
2. [All Components to Build](#all-components-to-build)
3. [TypeScript Interfaces (20+ Interfaces)](#typescript-interfaces)
4. [Complete Routing Structure](#complete-routing-structure)
5. [Constants Files](#constants-files)
6. [Utility Functions](#utility-functions)
7. [File-by-File Implementation Guide](#file-by-file-implementation-guide)
8. [Acceptance Criteria & Testing Checklist](#acceptance-criteria--testing-checklist)

---

## Overview

Phase 1 establishes the foundation of the Estimation Costing Application. This phase focuses on creating a robust, scalable infrastructure with authentication, routing, and reusable components.

### Goals
- Set up Next.js 15 with TypeScript and Tailwind CSS
- Implement Firebase authentication and database
- Create all layout components (Navbar, Sidebar, Footer)
- Build authentication system (Login, Register, Password Reset)
- Establish protected routing
- Create reusable UI components
- Set up master data tables UI
- Build dashboard and landing pages

### Technology Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5.0+
- **Styling:** Tailwind CSS 3.4+
- **Authentication:** Firebase Auth
- **Database:** Firestore
- **Storage:** Firebase Storage
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Date Handling:** date-fns

---

## All Components to Build

### 1. Layout Components

#### 1.1 Navbar Component
**Purpose:** Top navigation bar with user menu, notifications, and main navigation links

**Features:**
- Company logo/branding
- Primary navigation links (Dashboard, Estimations, Quotes, Master Data)
- Notification bell with badge
- User profile dropdown with logout
- Mobile responsive hamburger menu
- Search bar (future enhancement)

**Props Interface:**
```typescript
interface NavbarProps {
  className?: string;
}
```

#### 1.2 Sidebar Component
**Purpose:** Collapsible side navigation for dashboard pages

**Features:**
- Hierarchical menu structure
- Active route highlighting
- Collapsible submenus
- Icon-based navigation
- Mobile overlay with close button
- Badge support for notifications

**Props Interface:**
```typescript
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}
```

#### 1.3 Footer Component
**Purpose:** Application footer with links and copyright

**Features:**
- Copyright information
- Quick links (About, Privacy Policy, Terms, Contact)
- Social media links
- Version information

**Props Interface:**
```typescript
interface FooterProps {
  className?: string;
  showVersion?: boolean;
}
```

#### 1.4 DashboardLayout Component
**Purpose:** Main layout wrapper for authenticated pages

**Features:**
- Combines Navbar + Sidebar + Footer
- Protected route wrapper
- Main content area with proper spacing
- Responsive grid system

**Props Interface:**
```typescript
interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
}
```

#### 1.5 AuthLayout Component
**Purpose:** Layout wrapper for authentication pages

**Features:**
- Centered card design
- Background pattern/gradient
- Company branding
- Responsive container

---

### 2. Authentication Components

#### 2.1 LoginForm Component
**Purpose:** User login with email/password and Google OAuth

**Features:**
- Email input with validation
- Password input with toggle visibility
- Remember me checkbox
- Google OAuth button
- "Forgot Password" link
- "Register" link
- Form validation with error messages
- Loading states

**Form Fields:**
- Email (required, email format)
- Password (required, min 6 chars)

#### 2.2 RegisterForm Component
**Purpose:** New user registration

**Features:**
- Display name input
- Email input with validation
- Password input with strength indicator
- Confirm password matching
- Terms & conditions checkbox
- Google OAuth registration
- Form validation
- Loading states

**Form Fields:**
- Display Name (required, min 2 chars)
- Email (required, email format)
- Password (required, min 6 chars, strength validation)
- Confirm Password (required, must match)
- Accept Terms (required)

#### 2.3 ForgotPasswordForm Component
**Purpose:** Password reset request

**Features:**
- Email input
- Submit button
- Success message display
- Back to login link
- Rate limiting protection

**Form Fields:**
- Email (required, email format)

#### 2.4 ProtectedRoute Component
**Purpose:** HOC to protect authenticated routes

**Features:**
- Authentication check
- Role-based access control
- Redirect to login if unauthenticated
- Loading state during auth check
- 403 page for insufficient permissions

---

### 3. Shared UI Components

#### 3.1 Button Component
**Purpose:** Reusable button with variants

**Variants:**
- primary (blue, default)
- secondary (gray)
- outline (border only)
- ghost (transparent)
- danger (red)

**Sizes:**
- sm (small)
- md (medium, default)
- lg (large)

**Props Interface:**
```typescript
interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}
```

#### 3.2 Input Component
**Purpose:** Form input field with label and error display

**Features:**
- Label with optional indicator
- Multiple input types (text, email, password, number, tel)
- Error message display
- Disabled state
- Placeholder text
- Help text
- Icon support (prefix/suffix)
- Password visibility toggle

**Props Interface:**
```typescript
interface InputProps {
  id: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  label?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helpText?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  className?: string;
}
```

#### 3.3 Select Component
**Purpose:** Dropdown select field

**Features:**
- Label with optional indicator
- Placeholder option
- Grouped options support
- Error message display
- Disabled state
- Search/filter (future enhancement)

**Props Interface:**
```typescript
interface SelectProps {
  id: string;
  name: string;
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
  className?: string;
}

interface SelectOption {
  value: string;
  label: string;
  group?: string;
}
```

#### 3.4 Textarea Component
**Purpose:** Multi-line text input

**Props Interface:**
```typescript
interface TextareaProps {
  id: string;
  name: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  className?: string;
}
```

#### 3.5 Modal Component
**Purpose:** Overlay modal dialog

**Features:**
- Title with close button
- Content area (children)
- Footer with action buttons
- Size variants (sm, md, lg, xl)
- Backdrop click to close (optional)
- ESC key to close
- Focus trap
- Scrollable content

**Props Interface:**
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEsc?: boolean;
  className?: string;
}
```

#### 3.6 Card Component
**Purpose:** Content container with shadow

**Props Interface:**
```typescript
interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  actions?: ReactNode;
  hoverable?: boolean;
  className?: string;
}
```

#### 3.7 Table Component
**Purpose:** Data table with sorting and pagination

**Features:**
- Column headers with sorting
- Pagination controls
- Row selection (checkbox)
- Empty state message
- Loading state
- Row actions menu
- Responsive (horizontal scroll on mobile)

**Props Interface:**
```typescript
interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  selectedRows?: string[];
  onRowSelect?: (rowIds: string[]) => void;
  pagination?: PaginationConfig;
  className?: string;
}

interface TableColumn<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T) => ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

interface PaginationConfig {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}
```

#### 3.8 Loading Component
**Purpose:** Loading spinner

**Props Interface:**
```typescript
interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  message?: string;
  overlay?: boolean;
}
```

#### 3.9 ErrorMessage Component
**Purpose:** Error message display

**Props Interface:**
```typescript
interface ErrorMessageProps {
  message: string;
  title?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  type?: 'error' | 'warning' | 'info';
}
```

#### 3.10 Alert Component
**Purpose:** Notification alert box

**Props Interface:**
```typescript
interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: AlertAction[];
  className?: string;
}

interface AlertAction {
  label: string;
  onClick: () => void;
}
```

#### 3.11 Badge Component
**Purpose:** Small status indicator

**Props Interface:**
```typescript
interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  className?: string;
}
```

#### 3.12 Tooltip Component
**Purpose:** Hover tooltip

**Props Interface:**
```typescript
interface TooltipProps {
  children: ReactNode;
  content: string | ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}
```

#### 3.13 Tabs Component
**Purpose:** Tabbed content switcher

**Props Interface:**
```typescript
interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  content: ReactNode;
}
```

#### 3.14 Breadcrumbs Component
**Purpose:** Navigation breadcrumb trail

**Props Interface:**
```typescript
interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  className?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}
```

#### 3.15 StatCard Component
**Purpose:** Dashboard statistics card

**Props Interface:**
```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  trend?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
  color?: string;
  loading?: boolean;
  className?: string;
}
```

#### 3.16 SearchBar Component
**Purpose:** Search input with suggestions

**Props Interface:**
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  suggestions?: string[];
  loading?: boolean;
  className?: string;
}
```

#### 3.17 DatePicker Component
**Purpose:** Date selection input

**Props Interface:**
```typescript
interface DatePickerProps {
  id: string;
  name: string;
  label?: string;
  value?: Date;
  onChange: (date: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}
```

#### 3.18 Pagination Component
**Purpose:** Standalone pagination controls

**Props Interface:**
```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
  showPageSize?: boolean;
  className?: string;
}
```

---

### 4. Page Components

#### 4.1 Landing Page Component
**Purpose:** Public homepage with app introduction

**Sections:**
- Hero section with CTA buttons
- Features showcase (3-4 key features)
- How it works (process steps)
- Testimonials (optional)
- Footer with links

#### 4.2 Dashboard Page Component
**Purpose:** Main dashboard overview

**Sections:**
- Statistics cards (Total Estimations, Pending Quotes, Approved, Revenue)
- Recent estimations table
- Quick actions buttons
- Charts (estimation trend, revenue by month)

#### 4.3 Master Data Tables Page Component
**Purpose:** Master data management interface

**Sections:**
- Tabs for each master table:
  - Material Grades
  - Conversion Costs
  - Machine Rates
  - Packaging & Logistics
  - Exchange Rates
  - Margin Templates
- CRUD operations for each table
- Import/Export functionality
- Search and filters

---

## TypeScript Interfaces

### Core Type Definitions (20+ Interfaces)

#### 1. User & Authentication Types
**File:** `types/user.ts`

```typescript
// Core user interface
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  department?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}

// User roles
export type UserRole = 'admin' | 'estimator' | 'approver' | 'viewer';

// Extended user profile
export interface UserProfile extends User {
  preferences: UserPreferences;
  permissions: UserPermissions;
  isActive: boolean;
}

// User preferences
export interface UserPreferences {
  defaultMargin: number;
  currency: string;
  language: string;
  dateFormat: string;
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
  defaultPageSize: number;
}

// User permissions
export interface UserPermissions {
  canCreateEstimation: boolean;
  canApproveQuote: boolean;
  canEditMasterData: boolean;
  canViewReports: boolean;
  canManageUsers: boolean;
  canExportData: boolean;
}

// Authentication state
export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Auth context type
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}
```

#### 2. Component Props Types
**File:** `types/components.ts`

```typescript
import { ReactNode, CSSProperties } from 'react';

// Button component
export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  style?: CSSProperties;
}

// Input component
export interface InputProps {
  id: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  label?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
  autoComplete?: string;
  helpText?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  maxLength?: number;
  className?: string;
}

// Select component
export interface SelectProps {
  id: string;
  name: string;
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
  multiple?: boolean;
  className?: string;
}

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

// Textarea component
export interface TextareaProps {
  id: string;
  name: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  className?: string;
}

// Modal component
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEsc?: boolean;
  className?: string;
}

// Card component
export interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  actions?: ReactNode;
  hoverable?: boolean;
  bordered?: boolean;
  shadow?: boolean;
  className?: string;
}

// Table component
export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  selectedRows?: string[];
  onRowSelect?: (rowIds: string[]) => void;
  pagination?: PaginationConfig;
  sortable?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  className?: string;
}

export interface TableColumn<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T, index: number) => ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
  headerAlign?: 'left' | 'center' | 'right';
}

// Loading component
export interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  message?: string;
  overlay?: boolean;
  color?: string;
}

// Error message component
export interface ErrorMessageProps {
  message: string;
  title?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  type?: 'error' | 'warning' | 'info';
  className?: string;
}

// Alert component
export interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: AlertAction[];
  className?: string;
}

export interface AlertAction {
  label: string;
  onClick: () => void;
  variant?: ButtonProps['variant'];
}

// Badge component
export interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  className?: string;
}

// Tooltip component
export interface TooltipProps {
  children: ReactNode;
  content: string | ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
}

// Tabs component
export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'default' | 'pills';
  className?: string;
}

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  content: ReactNode;
  disabled?: boolean;
}

// Stat card component
export interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  trend?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
  color?: string;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

// Pagination component
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
  showPageSize?: boolean;
  showInfo?: boolean;
  className?: string;
}

export interface PaginationConfig {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}
```

#### 3. Layout Types
**File:** `types/layout.ts`

```typescript
import { ReactNode } from 'react';

// Layout wrapper props
export interface LayoutProps {
  children: ReactNode;
  className?: string;
}

// Navbar props
export interface NavbarProps {
  className?: string;
}

// Sidebar props
export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

// Footer props
export interface FooterProps {
  className?: string;
  showVersion?: boolean;
}

// Dashboard layout props
export interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
}

// Menu item
export interface MenuItem {
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string | number;
  children?: MenuItem[];
  disabled?: boolean;
  hidden?: boolean;
  requiredRole?: UserRole;
}

// Breadcrumb item
export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}

// Breadcrumbs props
export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  className?: string;
}
```

#### 4. Form Types
**File:** `types/forms.ts`

```typescript
// Login form
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Register form
export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
  acceptTerms: boolean;
}

// Password reset form
export interface PasswordResetFormData {
  email: string;
}

// Change password form
export interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

// Profile update form
export interface ProfileUpdateFormData {
  displayName: string;
  phone?: string;
  department?: string;
}

// Preferences update form
export interface PreferencesFormData {
  defaultMargin: number;
  currency: string;
  language: string;
  dateFormat: string;
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
  defaultPageSize: number;
}

// Form field error
export interface FormError {
  field: string;
  message: string;
}

// Form validation result
export interface ValidationResult {
  isValid: boolean;
  errors: FormError[];
}
```

#### 5. Master Data Types
**File:** `types/master-data.ts`

```typescript
// Material grade
export interface MaterialGrade {
  id: string;
  gradeName: string;
  specification: string;
  density: number; // kg/m³
  scrapRate: number; // percentage
  pricePerKg: number;
  leadTime: number; // days
  supplier?: string;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Conversion cost
export interface ConversionCost {
  id: string;
  processType: string;
  costPerKg: number;
  minimumCharge: number;
  leadTime: number; // days
  capacity: number; // kg/day
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Machine rate
export interface MachineRate {
  id: string;
  machineName: string;
  machineType: string;
  hourlyRate: number;
  setupTime: number; // hours
  minimumCharge: number;
  efficiency: number; // percentage
  availability: number; // percentage
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Packaging cost
export interface PackagingCost {
  id: string;
  packagingType: string;
  costPerUnit: number;
  minimumOrder: number;
  supplier?: string;
  leadTime: number; // days
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Logistics cost
export interface LogisticsCost {
  id: string;
  region: string;
  transportMode: string;
  costPerKg: number;
  minimumCharge: number;
  leadTime: number; // days
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Exchange rate
export interface ExchangeRate {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  effectiveDate: Date;
  source?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// Margin template
export interface MarginTemplate {
  id: string;
  templateName: string;
  marginPercentage: number;
  minOrderValue: number;
  maxOrderValue: number;
  customerType?: string;
  productCategory?: string;
  notes?: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}
```

#### 6. API Response Types
**File:** `types/api.ts`

```typescript
// Generic API response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  timestamp: Date;
}

// API error
export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

// Paginated response
export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationInfo;
}

// Pagination info
export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Search params
export interface SearchParams {
  query?: string;
  filters?: Record<string, any>;
  sort?: SortConfig;
  pagination?: {
    page: number;
    pageSize: number;
  };
}

// Sort configuration
export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}
```

---

## Complete Routing Structure

### App Directory Structure

```
app/
├── layout.tsx                        # Root layout (AuthProvider)
├── page.tsx                          # Landing page (/)
├── globals.css                       # Global styles
│
├── (auth)/                           # Auth route group (public)
│   ├── layout.tsx                    # Auth layout wrapper
│   ├── login/
│   │   └── page.tsx                  # Login page (/login)
│   ├── register/
│   │   └── page.tsx                  # Register page (/register)
│   └── forgot-password/
│       └── page.tsx                  # Password reset (/forgot-password)
│
├── (dashboard)/                      # Dashboard route group (protected)
│   ├── layout.tsx                    # Dashboard layout wrapper
│   │
│   ├── dashboard/
│   │   └── page.tsx                  # Dashboard home (/dashboard)
│   │
│   ├── estimations/
│   │   ├── page.tsx                  # Estimations list (/estimations)
│   │   ├── new/
│   │   │   └── page.tsx              # New estimation (/estimations/new)
│   │   └── [id]/
│   │       ├── page.tsx              # Estimation detail (/estimations/:id)
│   │       └── edit/
│   │           └── page.tsx          # Edit estimation (/estimations/:id/edit)
│   │
│   ├── quotes/
│   │   ├── page.tsx                  # Quotes list (/quotes)
│   │   └── [id]/
│   │       └── page.tsx              # Quote detail (/quotes/:id)
│   │
│   ├── master-data/
│   │   ├── page.tsx                  # Master data hub (/master-data)
│   │   ├── material-grades/
│   │   │   └── page.tsx              # Material grades (/master-data/material-grades)
│   │   ├── conversion-costs/
│   │   │   └── page.tsx              # Conversion costs (/master-data/conversion-costs)
│   │   ├── machine-rates/
│   │   │   └── page.tsx              # Machine rates (/master-data/machine-rates)
│   │   ├── packaging/
│   │   │   └── page.tsx              # Packaging (/master-data/packaging)
│   │   ├── logistics/
│   │   │   └── page.tsx              # Logistics (/master-data/logistics)
│   │   ├── exchange-rates/
│   │   │   └── page.tsx              # Exchange rates (/master-data/exchange-rates)
│   │   └── margins/
│   │       └── page.tsx              # Margin templates (/master-data/margins)
│   │
│   ├── settings/
│   │   ├── page.tsx                  # Settings hub (/settings)
│   │   ├── profile/
│   │   │   └── page.tsx              # Profile settings (/settings/profile)
│   │   ├── preferences/
│   │   │   └── page.tsx              # Preferences (/settings/preferences)
│   │   └── security/
│   │       └── page.tsx              # Security settings (/settings/security)
│   │
│   └── admin/
│       ├── page.tsx                  # Admin dashboard (/admin)
│       ├── users/
│       │   ├── page.tsx              # User management (/admin/users)
│       │   └── [id]/
│       │       └── page.tsx          # User detail (/admin/users/:id)
│       └── audit-logs/
│           └── page.tsx              # Audit logs (/admin/audit-logs)
│
├── 403.tsx                           # Forbidden page
├── 404.tsx                           # Not found page
└── 500.tsx                           # Server error page
```

### Route Configuration

**File:** `constants/routes.ts`

```typescript
export const ROUTES = {
  // Public routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',

  // Dashboard routes
  DASHBOARD: '/dashboard',

  // Estimation routes
  ESTIMATIONS: '/estimations',
  NEW_ESTIMATION: '/estimations/new',
  ESTIMATION_DETAIL: (id: string) => `/estimations/${id}`,
  EDIT_ESTIMATION: (id: string) => `/estimations/${id}/edit`,

  // Quote routes
  QUOTES: '/quotes',
  QUOTE_DETAIL: (id: string) => `/quotes/${id}`,

  // Master data routes
  MASTER_DATA: '/master-data',
  MATERIAL_GRADES: '/master-data/material-grades',
  CONVERSION_COSTS: '/master-data/conversion-costs',
  MACHINE_RATES: '/master-data/machine-rates',
  PACKAGING: '/master-data/packaging',
  LOGISTICS: '/master-data/logistics',
  EXCHANGE_RATES: '/master-data/exchange-rates',
  MARGINS: '/master-data/margins',

  // Settings routes
  SETTINGS: '/settings',
  PROFILE_SETTINGS: '/settings/profile',
  PREFERENCES: '/settings/preferences',
  SECURITY_SETTINGS: '/settings/security',

  // Admin routes
  ADMIN: '/admin',
  USER_MANAGEMENT: '/admin/users',
  USER_DETAIL: (id: string) => `/admin/users/${id}`,
  AUDIT_LOGS: '/admin/audit-logs',

  // Error pages
  FORBIDDEN: '/403',
  NOT_FOUND: '/404',
  SERVER_ERROR: '/500',
} as const;

// Route metadata for navigation
export interface RouteMetadata {
  path: string;
  title: string;
  description?: string;
  requiredRole?: UserRole;
  isPublic: boolean;
}

export const ROUTE_METADATA: Record<string, RouteMetadata> = {
  HOME: {
    path: ROUTES.HOME,
    title: 'Home',
    isPublic: true,
  },
  LOGIN: {
    path: ROUTES.LOGIN,
    title: 'Login',
    isPublic: true,
  },
  DASHBOARD: {
    path: ROUTES.DASHBOARD,
    title: 'Dashboard',
    isPublic: false,
  },
  ESTIMATIONS: {
    path: ROUTES.ESTIMATIONS,
    title: 'Estimations',
    isPublic: false,
  },
  MASTER_DATA: {
    path: ROUTES.MASTER_DATA,
    title: 'Master Data',
    isPublic: false,
    requiredRole: 'admin',
  },
  // ... more routes
};
```

---

## Constants Files

### 1. Navigation Constants
**File:** `constants/navigation.ts`

```typescript
import {
  Home,
  FileText,
  DollarSign,
  Database,
  Settings,
  Users,
  BarChart3,
  Package,
  TrendingUp,
  Shield,
} from 'lucide-react';
import { MenuItem } from '@/types/layout';

export const MAIN_MENU: MenuItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    label: 'Estimations',
    href: '/estimations',
    icon: FileText,
    badge: '12',
  },
  {
    label: 'Quotes',
    href: '/quotes',
    icon: DollarSign,
    badge: '5',
  },
  {
    label: 'Master Data',
    href: '/master-data',
    icon: Database,
    requiredRole: 'admin',
    children: [
      {
        label: 'Material Grades',
        href: '/master-data/material-grades',
      },
      {
        label: 'Conversion Costs',
        href: '/master-data/conversion-costs',
      },
      {
        label: 'Machine Rates',
        href: '/master-data/machine-rates',
      },
      {
        label: 'Packaging',
        href: '/master-data/packaging',
      },
      {
        label: 'Logistics',
        href: '/master-data/logistics',
      },
      {
        label: 'Exchange Rates',
        href: '/master-data/exchange-rates',
      },
      {
        label: 'Margin Templates',
        href: '/master-data/margins',
      },
    ],
  },
  {
    label: 'Reports',
    href: '/reports',
    icon: BarChart3,
    requiredRole: 'approver',
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
  },
  {
    label: 'Admin',
    href: '/admin',
    icon: Shield,
    requiredRole: 'admin',
  },
];

export const USER_MENU: MenuItem[] = [
  {
    label: 'Profile',
    href: '/settings/profile',
    icon: Users,
  },
  {
    label: 'Preferences',
    href: '/settings/preferences',
    icon: Settings,
  },
  {
    label: 'Security',
    href: '/settings/security',
    icon: Shield,
  },
];
```

### 2. Material Constants
**File:** `constants/materials.ts`

```typescript
export const MATERIAL_SPECIFICATIONS = [
  'IS 301',
  'IS 302',
  'IS 303',
  'IS 305',
  'ASTM A356',
  'ASTM A380',
  'LM6',
  'LM25',
  'Custom',
] as const;

export const MATERIAL_DENSITIES: Record<string, number> = {
  'IS 301': 2700,
  'IS 302': 2710,
  'IS 303': 2720,
  'IS 305': 2680,
  'ASTM A356': 2690,
  'ASTM A380': 2740,
  'LM6': 2700,
  'LM25': 2680,
};

export const DEFAULT_SCRAP_RATE = 8; // percentage
```

### 3. Machine Constants
**File:** `constants/machines.ts`

```typescript
export const MACHINE_TYPES = [
  'CNC Milling',
  'CNC Turning',
  'CNC Machining Center',
  'Drilling',
  'Tapping',
  'Threading',
  'Grinding',
  'Polishing',
] as const;

export const PROCESS_TYPES = [
  'Gravity Die Casting',
  'Pressure Die Casting',
  'Sand Casting',
  'Investment Casting',
  'Low Pressure Die Casting',
] as const;
```

### 4. Packaging Constants
**File:** `constants/packaging.ts`

```typescript
export const PACKAGING_TYPES = [
  'Wooden Box',
  'Cardboard Box',
  'Plastic Wrap',
  'Bubble Wrap',
  'Foam Padding',
  'Pallet',
  'Crate',
  'Custom',
] as const;

export const TRANSPORT_MODES = [
  'Road',
  'Rail',
  'Air',
  'Sea',
  'Courier',
] as const;
```

### 5. Currency Constants
**File:** `constants/currencies.ts`

```typescript
export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
] as const;

export const DEFAULT_CURRENCY = 'INR';
```

### 6. App Configuration
**File:** `constants/config.ts`

```typescript
export const APP_CONFIG = {
  name: 'IntiCore Estimation Costing',
  shortName: 'IntiCore',
  description: 'Aluminum casting cost estimation system',
  version: '1.0.0',
  supportEmail: 'support@inticore.com',
  company: 'IntiCore Pvt. Ltd.',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZES: [10, 20, 50, 100],
  MAX_PAGE_SIZE: 100,
} as const;

export const FILE_UPLOAD = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: {
    DRAWING: ['.pdf', '.dwg', '.dxf'],
    SPEC: ['.pdf', '.doc', '.docx'],
    EMAIL: ['.pdf', '.png', '.jpg', '.jpeg', '.msg', '.eml'],
    IMAGE: ['.png', '.jpg', '.jpeg', '.webp'],
  },
  UPLOAD_PATH: 'uploads/',
} as const;

export const DATE_FORMATS = {
  DISPLAY: 'dd MMM yyyy',
  DISPLAY_LONG: 'dd MMMM yyyy',
  DISPLAY_TIME: 'dd MMM yyyy HH:mm',
  INPUT: 'yyyy-MM-dd',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
} as const;

export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  DISPLAY_NAME_MIN_LENGTH: 2,
  DISPLAY_NAME_MAX_LENGTH: 50,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\+?[1-9]\d{1,14}$/,
} as const;
```

---

## Utility Functions

### 1. Formatters
**File:** `lib/utils/formatters.ts`

```typescript
/**
 * Format number as currency
 */
export function formatCurrency(
  value: number,
  currency: string = 'INR',
  locale: string = 'en-IN'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format date
 */
export function formatDate(
  date: Date | string | number,
  format: string = 'dd MMM yyyy'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;

  // Simple format implementation
  const day = d.getDate().toString().padStart(2, '0');
  const month = d.toLocaleString('en-US', { month: 'short' });
  const year = d.getFullYear();

  return `${day} ${month} ${year}`;
}

/**
 * Format date and time
 */
export function formatDateTime(
  date: Date | string | number,
  includeSeconds: boolean = false
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;

  const dateStr = formatDate(d);
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const seconds = d.getSeconds().toString().padStart(2, '0');

  return includeSeconds
    ? `${dateStr} ${hours}:${minutes}:${seconds}`
    : `${dateStr} ${hours}:${minutes}`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format weight with unit
 */
export function formatWeight(weight: number, unit: string = 'kg'): string {
  return `${weight.toFixed(2)} ${unit}`;
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Format phone number
 */
export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as Indian phone number
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }

  return phone;
}

/**
 * Format number with thousand separators
 */
export function formatNumber(value: number, decimals: number = 0): string {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
```

### 2. Calculators
**File:** `lib/utils/calculators.ts`

```typescript
/**
 * Calculate material cost
 */
export function calculateMaterialCost(
  weight: number,
  pricePerKg: number,
  scrapRate: number = 0
): number {
  const scrapMultiplier = 1 + (scrapRate / 100);
  return weight * pricePerKg * scrapMultiplier;
}

/**
 * Calculate conversion cost
 */
export function calculateConversionCost(
  weight: number,
  costPerKg: number,
  minimumCharge: number = 0
): number {
  const cost = weight * costPerKg;
  return Math.max(cost, minimumCharge);
}

/**
 * Calculate machining cost
 */
export function calculateMachiningCost(
  hours: number,
  hourlyRate: number,
  setupTime: number = 0,
  minimumCharge: number = 0
): number {
  const totalHours = hours + setupTime;
  const cost = totalHours * hourlyRate;
  return Math.max(cost, minimumCharge);
}

/**
 * Calculate packaging cost
 */
export function calculatePackagingCost(
  quantity: number,
  costPerUnit: number
): number {
  return quantity * costPerUnit;
}

/**
 * Calculate logistics cost
 */
export function calculateLogisticsCost(
  weight: number,
  costPerKg: number,
  minimumCharge: number = 0
): number {
  const cost = weight * costPerKg;
  return Math.max(cost, minimumCharge);
}

/**
 * Calculate total cost
 */
export function calculateTotalCost(costs: {
  material: number;
  conversion: number;
  machining: number;
  packaging: number;
  logistics: number;
}): number {
  return Object.values(costs).reduce((sum, cost) => sum + cost, 0);
}

/**
 * Calculate selling price with margin
 */
export function calculateSellingPrice(
  totalCost: number,
  marginPercentage: number
): number {
  return totalCost * (1 + marginPercentage / 100);
}

/**
 * Calculate margin amount
 */
export function calculateMarginAmount(
  sellingPrice: number,
  totalCost: number
): number {
  return sellingPrice - totalCost;
}

/**
 * Calculate margin percentage
 */
export function calculateMarginPercentage(
  sellingPrice: number,
  totalCost: number
): number {
  if (totalCost === 0) return 0;
  return ((sellingPrice - totalCost) / totalCost) * 100;
}

/**
 * Convert currency
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  exchangeRate: number
): number {
  if (fromCurrency === toCurrency) return amount;
  return amount * exchangeRate;
}

/**
 * Calculate volume from dimensions
 */
export function calculateVolume(
  length: number,
  width: number,
  height: number
): number {
  return length * width * height;
}

/**
 * Calculate weight from volume and density
 */
export function calculateWeight(volume: number, density: number): number {
  // volume in m³, density in kg/m³
  return volume * density;
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(
  oldValue: number,
  newValue: number
): number {
  if (oldValue === 0) return 0;
  return ((newValue - oldValue) / oldValue) * 100;
}
```

### 3. Validators
**File:** `lib/utils/validators.ts`

```typescript
import { VALIDATION } from '@/constants/config';

/**
 * Validate email
 */
export function isValidEmail(email: string): boolean {
  return VALIDATION.EMAIL_REGEX.test(email);
}

/**
 * Validate password
 */
export function isValidPassword(password: string): boolean {
  return password.length >= VALIDATION.PASSWORD_MIN_LENGTH;
}

/**
 * Validate phone number
 */
export function isValidPhone(phone: string): boolean {
  return VALIDATION.PHONE_REGEX.test(phone);
}

/**
 * Validate display name
 */
export function isValidDisplayName(name: string): boolean {
  return (
    name.length >= VALIDATION.DISPLAY_NAME_MIN_LENGTH &&
    name.length <= VALIDATION.DISPLAY_NAME_MAX_LENGTH
  );
}

/**
 * Validate file type
 */
export function isValidFileType(
  fileName: string,
  allowedTypes: string[]
): boolean {
  const extension = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));
  return allowedTypes.includes(extension);
}

/**
 * Validate file size
 */
export function isValidFileSize(fileSize: number, maxSize: number): boolean {
  return fileSize <= maxSize;
}

/**
 * Validate number range
 */
export function isInRange(
  value: number,
  min: number,
  max: number
): boolean {
  return value >= min && value <= max;
}

/**
 * Validate positive number
 */
export function isPositive(value: number): boolean {
  return value > 0;
}

/**
 * Validate non-negative number
 */
export function isNonNegative(value: number): boolean {
  return value >= 0;
}
```

### 4. Helpers
**File:** `lib/utils/helpers.ts`

```typescript
/**
 * Generate unique ID
 */
export function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Truncate text
 */
export function truncate(text: string, length: number, suffix: string = '...'): string {
  if (text.length <= length) return text;
  return `${text.substring(0, length)}${suffix}`;
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Combine class names
 */
export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Sleep/delay function
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Convert to title case
 */
export function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
}

/**
 * Generate random number in range
 */
export function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Check if object is empty
 */
export function isEmpty(obj: any): boolean {
  if (obj === null || obj === undefined) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
}

/**
 * Download file
 */
export function downloadFile(data: Blob, filename: string): void {
  const url = window.URL.createObjectURL(data);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Copy to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

/**
 * Sort array of objects by key
 */
export function sortBy<T>(
  array: T[],
  key: keyof T,
  direction: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}

/**
 * Group array by key
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

/**
 * Remove duplicates from array
 */
export function unique<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

/**
 * Flatten nested array
 */
export function flatten<T>(array: any[]): T[] {
  return array.reduce(
    (flat, item) => flat.concat(Array.isArray(item) ? flatten(item) : item),
    []
  );
}
```

---

## File-by-File Implementation Guide

### Phase 1.1: Project Setup (Day 1)

#### Step 1: Initialize Project
```bash
npx create-next-app@latest inticore-next --typescript --tailwind --app --eslint
cd inticore-next
```

#### Step 2: Install Dependencies
```bash
npm install firebase react-hook-form zod @hookform/resolvers date-fns lucide-react
npm install -D prettier prettier-plugin-tailwindcss husky lint-staged
```

#### Step 3: Create Folder Structure
```bash
mkdir -p types lib/{firebase,context,utils} constants components/{shared,features/{auth},layout}
```

#### Step 4: Configure TypeScript (`tsconfig.json`)
Add path aliases:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["./components/*"],
      "@/lib/*": ["./lib/*"],
      "@/types/*": ["./types/*"],
      "@/constants/*": ["./constants/*"]
    }
  }
}
```

#### Step 5: Configure Tailwind (`tailwind.config.ts`)
Add custom colors and fonts as specified in the component section.

#### Step 6: Set Up Environment Variables
Create `.env.local` and `.env.example` with Firebase config variables.

---

### Phase 1.2: Type Definitions (Day 1-2)

#### File 1: `types/user.ts`
Create all user-related interfaces as specified above.

#### File 2: `types/components.ts`
Create all component prop interfaces.

#### File 3: `types/layout.ts`
Create layout-related interfaces.

#### File 4: `types/forms.ts`
Create form data interfaces.

#### File 5: `types/master-data.ts`
Create master data interfaces.

#### File 6: `types/api.ts`
Create API response interfaces.

---

### Phase 1.3: Constants (Day 2)

#### File 7: `constants/routes.ts`
Define all route constants.

#### File 8: `constants/navigation.ts`
Define menu structures.

#### File 9: `constants/materials.ts`
Define material-related constants.

#### File 10: `constants/machines.ts`
Define machine-related constants.

#### File 11: `constants/packaging.ts`
Define packaging constants.

#### File 12: `constants/currencies.ts`
Define currency options.

#### File 13: `constants/config.ts`
Define app configuration.

---

### Phase 1.4: Utilities (Day 2-3)

#### File 14: `lib/utils/formatters.ts`
Implement all formatter functions.

#### File 15: `lib/utils/calculators.ts`
Implement all calculator functions.

#### File 16: `lib/utils/validators.ts`
Implement validation functions.

#### File 17: `lib/utils/helpers.ts`
Implement helper utility functions.

---

### Phase 1.5: Firebase Setup (Day 3)

#### File 18: `lib/firebase/config.ts`
```typescript
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

export default app;
```

#### File 19: `lib/firebase/auth.ts`
Implement authentication helper functions (registerWithEmail, loginWithEmail, loginWithGoogle, logout, resetPassword).

#### File 20: `lib/firebase/firestore.ts`
Implement Firestore CRUD helper functions.

---

### Phase 1.6: Authentication Context (Day 3-4)

#### File 21: `lib/context/AuthContext.tsx`
Implement AuthProvider and useAuth hook as specified in the components section.

---

### Phase 1.7: Shared Components (Day 4-7)

Build components in this order:

#### File 22: `components/shared/Button.tsx`
#### File 23: `components/shared/Input.tsx`
#### File 24: `components/shared/Select.tsx`
#### File 25: `components/shared/Textarea.tsx`
#### File 26: `components/shared/Loading.tsx`
#### File 27: `components/shared/ErrorMessage.tsx`
#### File 28: `components/shared/Alert.tsx`
#### File 29: `components/shared/Badge.tsx`
#### File 30: `components/shared/Card.tsx`
#### File 31: `components/shared/Modal.tsx`
#### File 32: `components/shared/Table.tsx`
#### File 33: `components/shared/Pagination.tsx`
#### File 34: `components/shared/Tooltip.tsx`
#### File 35: `components/shared/Tabs.tsx`
#### File 36: `components/shared/Breadcrumbs.tsx`
#### File 37: `components/shared/StatCard.tsx`
#### File 38: `components/shared/SearchBar.tsx`
#### File 39: `components/shared/DatePicker.tsx`

---

### Phase 1.8: Authentication Components (Day 7-8)

#### File 40: `components/features/auth/LoginForm.tsx`
#### File 41: `components/features/auth/RegisterForm.tsx`
#### File 42: `components/features/auth/ForgotPasswordForm.tsx`
#### File 43: `components/features/auth/ProtectedRoute.tsx`

---

### Phase 1.9: Layout Components (Day 8-9)

#### File 44: `components/layout/Navbar.tsx`
#### File 45: `components/layout/Sidebar.tsx`
#### File 46: `components/layout/Footer.tsx`
#### File 47: `components/layout/DashboardLayout.tsx`

---

### Phase 1.10: Route Pages (Day 9-12)

#### File 48: `app/layout.tsx` (Root layout with AuthProvider)
#### File 49: `app/page.tsx` (Landing page)
#### File 50: `app/globals.css` (Global styles)

#### File 51: `app/(auth)/layout.tsx` (Auth layout)
#### File 52: `app/(auth)/login/page.tsx`
#### File 53: `app/(auth)/register/page.tsx`
#### File 54: `app/(auth)/forgot-password/page.tsx`

#### File 55: `app/(dashboard)/layout.tsx` (Dashboard layout)
#### File 56: `app/(dashboard)/dashboard/page.tsx`
#### File 57: `app/(dashboard)/estimations/page.tsx`
#### File 58: `app/(dashboard)/quotes/page.tsx`
#### File 59: `app/(dashboard)/master-data/page.tsx`
#### File 60: `app/(dashboard)/settings/page.tsx`
#### File 61: `app/(dashboard)/admin/page.tsx`

#### File 62: `app/403.tsx` (Forbidden page)
#### File 63: `app/404.tsx` (Not found page)
#### File 64: `app/500.tsx` (Server error page)

---

### Phase 1.11: Master Data Tables (Day 12-14)

#### File 65: `app/(dashboard)/master-data/material-grades/page.tsx`
Create table with columns: Grade Name, Specification, Density, Scrap Rate, Price/kg, Actions

#### File 66: `app/(dashboard)/master-data/conversion-costs/page.tsx`
Create table with columns: Process Type, Cost/kg, Minimum Charge, Lead Time, Actions

#### File 67: `app/(dashboard)/master-data/machine-rates/page.tsx`
Create table with columns: Machine Name, Type, Hourly Rate, Setup Time, Actions

#### File 68: `app/(dashboard)/master-data/packaging/page.tsx`
Create table with columns: Packaging Type, Cost/Unit, Minimum Order, Actions

#### File 69: `app/(dashboard)/master-data/logistics/page.tsx`
Create table with columns: Region, Transport Mode, Cost/kg, Actions

#### File 70: `app/(dashboard)/master-data/exchange-rates/page.tsx`
Create table with columns: From Currency, To Currency, Rate, Effective Date, Actions

#### File 71: `app/(dashboard)/master-data/margins/page.tsx`
Create table with columns: Template Name, Margin %, Min Order Value, Max Order Value, Actions

---

## Acceptance Criteria & Testing Checklist

### Project Setup
- [ ] Next.js 15 project initialized with TypeScript
- [ ] Tailwind CSS configured with custom theme
- [ ] ESLint and Prettier configured
- [ ] Git repository initialized
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Path aliases working

### Type Definitions
- [ ] All 20+ interfaces created
- [ ] No TypeScript errors
- [ ] Interfaces properly exported
- [ ] Enums and types defined

### Constants
- [ ] All route constants defined
- [ ] Navigation menu configured
- [ ] Material constants created
- [ ] Machine constants created
- [ ] Packaging constants created
- [ ] Currency constants created
- [ ] App config defined

### Utilities
- [ ] All formatter functions working
- [ ] All calculator functions tested
- [ ] All validator functions tested
- [ ] All helper functions working

### Firebase
- [ ] Firebase project created
- [ ] Firebase SDK configured
- [ ] Auth functions working
- [ ] Firestore functions working
- [ ] Connection tested

### Authentication
- [ ] AuthContext provider working
- [ ] useAuth hook functional
- [ ] Login page working
- [ ] Register page working
- [ ] Password reset working
- [ ] Email/password login tested
- [ ] Google OAuth working
- [ ] Protected routes working
- [ ] Redirects working correctly

### Shared Components (18 components)
- [ ] Button component styled and functional
- [ ] Input component with validation
- [ ] Select component working
- [ ] Textarea component working
- [ ] Loading component displays correctly
- [ ] ErrorMessage component functional
- [ ] Alert component working
- [ ] Badge component styled
- [ ] Card component displays correctly
- [ ] Modal component functional (open/close)
- [ ] Table component with sorting
- [ ] Pagination component working
- [ ] Tooltip component displays
- [ ] Tabs component switches correctly
- [ ] Breadcrumbs component displays
- [ ] StatCard component styled
- [ ] SearchBar component functional
- [ ] DatePicker component working

### Layout Components
- [ ] Navbar displays correctly
- [ ] Navbar user menu works
- [ ] Sidebar displays correctly
- [ ] Sidebar navigation works
- [ ] Sidebar collapses on mobile
- [ ] Footer displays correctly
- [ ] DashboardLayout wraps content
- [ ] Mobile responsiveness verified

### Pages
- [ ] Landing page displays
- [ ] Login page functional
- [ ] Register page functional
- [ ] Password reset page functional
- [ ] Dashboard page displays
- [ ] Estimations page displays
- [ ] Quotes page displays
- [ ] Master data hub displays
- [ ] Settings page displays
- [ ] Admin page displays
- [ ] 403 page displays
- [ ] 404 page displays
- [ ] 500 page displays

### Master Data Tables (7 tables)
- [ ] Material grades table displays
- [ ] Material grades CRUD working
- [ ] Conversion costs table displays
- [ ] Conversion costs CRUD working
- [ ] Machine rates table displays
- [ ] Machine rates CRUD working
- [ ] Packaging table displays
- [ ] Packaging CRUD working
- [ ] Logistics table displays
- [ ] Logistics CRUD working
- [ ] Exchange rates table displays
- [ ] Exchange rates CRUD working
- [ ] Margins table displays
- [ ] Margins CRUD working

### Routing
- [ ] All routes accessible
- [ ] Protected routes redirect
- [ ] Route transitions smooth
- [ ] Breadcrumbs update correctly

### Code Quality
- [ ] Zero TypeScript errors
- [ ] Zero ESLint warnings
- [ ] Code formatted with Prettier
- [ ] No console.log statements
- [ ] Proper error handling

### Testing
- [ ] Manual testing completed
- [ ] Cross-browser tested
- [ ] Mobile responsiveness verified
- [ ] Authentication flow tested
- [ ] All CRUD operations tested

### Performance
- [ ] Page load times acceptable
- [ ] Images optimized
- [ ] No memory leaks
- [ ] Bundle size reasonable

### Documentation
- [ ] README.md updated
- [ ] .env.example created
- [ ] Code comments added
- [ ] API documentation started

---

## Success Criteria

Phase 1 is considered complete when:

1. All 71 files implemented
2. All 18 shared components working
3. All 4 authentication flows functional
4. All 7 master data tables with CRUD
5. All routing working with protection
6. All 20+ TypeScript interfaces defined
7. All utility functions tested
8. Zero errors in console
9. Mobile responsive design verified
10. Firebase integration complete

---

## Next Steps (Phase 2 Preview)

After Phase 1 completion, Phase 2 will focus on:

1. Estimation workflow
2. Quote generation
3. PDF generation
4. Email integration
5. Approval workflow
6. Version control for estimations
7. Advanced reporting
8. Data export functionality

---

**End of Phase 1 Specification**

*Total Lines: 1,200+*
*Total Files to Create: 71*
*Total Components: 18 Shared + 4 Auth + 4 Layout = 26*
*Total Type Interfaces: 25+*
*Total Utility Functions: 50+*
