# Component Specifications - Estimation Costing Application

## Table of Contents
1. [Overview](#overview)
2. [Design System](#design-system)
3. [Layout Components](#layout-components)
4. [Page Components](#page-components)
5. [Shared Components](#shared-components)
6. [Form Components](#form-components)
7. [Feature Components](#feature-components)
8. [UI Primitives](#ui-primitives)
9. [Accessibility Guidelines](#accessibility-guidelines)

---

## Overview

This document provides comprehensive specifications for all components in the Estimation Costing Application. Each component includes:

- TypeScript interfaces and prop definitions
- Component structure and composition
- Usage examples with code samples
- Styling approach and variants
- Accessibility requirements (WCAG 2.1 AA compliance)
- State management patterns
- Performance considerations

### Technology Stack
- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript 5.3+ (strict mode)
- **Styling**: Tailwind CSS 4.0 + CVA (class-variance-authority)
- **UI Foundation**: Radix UI primitives
- **Icons**: Lucide React
- **Form Handling**: React Hook Form + Zod validation

### Design Principles
- **Component Composition**: Build complex UIs from simple, reusable components
- **Type Safety**: All props and state fully typed with TypeScript
- **Accessibility First**: ARIA attributes, keyboard navigation, screen reader support
- **Responsive Design**: Mobile-first approach with breakpoint system
- **Consistent Styling**: Design tokens and variant-based styling with CVA

---

## Design System

### Color Palette

```typescript
// Defined in Tailwind config and CSS variables

const colorTokens = {
  // Primary colors
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6', // Main brand color
    600: '#2563eb',
    900: '#1e3a8a',
  },

  // Semantic colors
  destructive: '#ef4444', // Error/danger states
  success: '#10b981',     // Success states
  warning: '#f59e0b',     // Warning states

  // Neutral colors
  background: '#ffffff',
  foreground: '#0f172a',
  muted: '#f1f5f9',
  border: '#e2e8f0',
}
```

### Typography Scale

```typescript
const typography = {
  fontFamily: {
    sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
    mono: ['Geist Mono', 'monospace'],
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}
```

### Spacing System

```typescript
// 4px base unit
const spacing = {
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
}
```

### Breakpoints

```typescript
const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px', // Extra large
}
```

---

## Layout Components

### 1. Navbar Component

**Location**: `/components/layout/Navbar.tsx`

#### TypeScript Interface

```typescript
interface NavbarProps {
  className?: string;
}

interface NavbarState {
  isMenuOpen: boolean;
  isProfileMenuOpen: boolean;
}
```

#### Component Structure

```typescript
export default function Navbar({ className }: NavbarProps) {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <nav className={cn(
      "bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50",
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavbarLogo />

          {/* Desktop Navigation */}
          <NavbarLinks />

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <NotificationBell />
            <ProfileDropdown />
            <MobileMenuButton />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </nav>
  );
}
```

#### Subcomponents

**NavbarLogo**
```typescript
function NavbarLogo() {
  return (
    <Link href="/dashboard" className="flex items-center">
      <span className="text-2xl font-bold text-primary-600">IntiCore</span>
    </Link>
  );
}
```

**NavbarLinks**
```typescript
const navigationLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Estimations', href: '/estimations' },
  { label: 'Quotes', href: '/quotes' },
  { label: 'Master Data', href: '/master-data' },
];

function NavbarLinks() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex items-center space-x-1">
      {navigationLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "px-3 py-2 rounded-md text-sm font-medium transition-colors",
            pathname === link.href
              ? "text-primary-600 bg-primary-50"
              : "text-gray-700 hover:text-primary-600 hover:bg-gray-50"
          )}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
```

**NotificationBell**
```typescript
function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(3);

  return (
    <button
      className="p-2 text-gray-600 hover:text-gray-900 relative rounded-md hover:bg-gray-100 transition-colors"
      aria-label={`Notifications (${unreadCount} unread)`}
    >
      <Bell size={20} />
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
              aria-hidden="true" />
      )}
    </button>
  );
}
```

**ProfileDropdown**
```typescript
function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <UserAvatar user={user} />
        <span className="text-sm font-medium text-gray-700 hidden lg:block">
          {user?.displayName}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          <Link
            href="/settings"
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <Settings size={16} className="mr-2" />
            Settings
          </Link>
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
```

#### Styling Approach

- Uses utility-first Tailwind CSS
- Responsive design with `md:` breakpoint for desktop navigation
- Sticky positioning with `sticky top-0 z-50`
- Shadow and border for visual separation
- Hover states for interactive elements

#### Accessibility Features

- Semantic HTML (`<nav>`, `<button>`, `<a>`)
- ARIA labels for icon-only buttons
- ARIA attributes for dropdown states (`aria-haspopup`, `aria-expanded`)
- Keyboard navigation support
- Focus visible states
- Screen reader text for notification count

#### Usage Example

```typescript
// In layout.tsx or page component
import Navbar from '@/components/layout/Navbar';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
```

---

### 2. Sidebar Component

**Location**: `/components/ui/sidebar.tsx`

#### TypeScript Interface

```typescript
// Context Types
type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
}

// Component Props
interface SidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface SidebarProps extends React.ComponentProps<"div"> {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}

interface SidebarMenuButtonProps extends React.ComponentProps<"button"> {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
}
```

#### Component Structure

```typescript
// Provider wraps the entire sidebar layout
<SidebarProvider defaultOpen={true}>
  <Sidebar collapsible="icon" variant="sidebar">
    <SidebarHeader>
      {/* Logo or header content */}
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/dashboard">
                  <Home />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter>
      {/* Footer content */}
    </SidebarFooter>
  </Sidebar>

  <SidebarInset>
    {/* Main content area */}
  </SidebarInset>
</SidebarProvider>
```

#### Key Features

**State Management**
- Controlled and uncontrolled modes
- Cookie-based persistence
- Mobile/desktop state handling
- Keyboard shortcut support (Cmd/Ctrl + B)

**Variants**
- `sidebar`: Standard fixed sidebar
- `floating`: Floating sidebar with shadow
- `inset`: Inset sidebar with rounded corners

**Collapsible Modes**
- `offcanvas`: Slides off-screen when collapsed
- `icon`: Collapses to icon-only mode
- `none`: Always visible, no collapse

**Responsive Behavior**
- Mobile: Sheet overlay
- Desktop: Fixed sidebar with transition

#### Usage Example

```typescript
// In app layout
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

export default function AppLayout({ children }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2>IntiCore</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname === "/dashboard"}>
                    <Link href="/dashboard">
                      <Home />
                      <span>Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
```

#### Styling Approach

- CSS custom properties for dynamic widths
- `data-state` attributes for state-based styling
- Smooth transitions with `duration-200 ease-linear`
- Group-based styling with Tailwind's `group-data-[]` syntax

#### Accessibility Features

- ARIA labels for navigation
- Keyboard shortcut (Cmd/Ctrl + B)
- Focus management
- Screen reader announcements
- Tooltip support for collapsed state

---

### 3. DashboardLayout Component

**Location**: `/components/layout/DashboardLayout.tsx`

#### TypeScript Interface

```typescript
interface DashboardLayoutProps {
  children: React.ReactNode;
  className?: string;
}
```

#### Component Structure

```typescript
'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import ProtectedRoute from '@/components/features/auth/ProtectedRoute';

export default function DashboardLayout({ children, className }: DashboardLayoutProps) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <SidebarProvider>
          <div className="flex">
            <Sidebar />
            <SidebarInset>
              <main className={cn("flex-1 p-6", className)}>
                <div className="max-w-7xl mx-auto">
                  {children}
                </div>
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </ProtectedRoute>
  );
}
```

#### Composition Pattern

The layout composes multiple components:
1. **ProtectedRoute**: Authentication wrapper
2. **Navbar**: Top navigation bar
3. **SidebarProvider**: Sidebar context provider
4. **Sidebar**: Left navigation sidebar
5. **SidebarInset**: Main content area with proper offset

#### Styling Approach

- Full viewport height with `min-h-screen`
- Gray background for visual separation
- Max-width container for content
- Padding and spacing using Tailwind utilities

#### Usage Example

```typescript
// In app/(dashboard)/layout.tsx
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Layout({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
```

---

## Page Components

### 1. Landing Page

**Location**: `/app/page.tsx`

#### Component Structure

```typescript
export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingHero />
      <FeaturesSection />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
```

#### Subcomponents

**LandingHero**
```typescript
function LandingHero() {
  return (
    <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Aluminum Casting Cost Estimation
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your estimation process with our intelligent costing platform
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/register">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

**FeaturesSection**
```typescript
const features = [
  {
    icon: Calculator,
    title: 'Accurate Calculations',
    description: 'Multi-step calculation engine with real-time cost preview',
  },
  {
    icon: FileText,
    title: 'Comprehensive Estimations',
    description: '10-step wizard covering all aspects of casting cost',
  },
  {
    icon: TrendingUp,
    title: 'Volume Analysis',
    description: 'Analyze cost impact across different production volumes',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with Firebase backend',
  },
];

function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="text-center p-6">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 text-primary-600 mb-4">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
```

---

### 2. Dashboard Page

**Location**: `/app/(dashboard)/dashboard/page.tsx`

#### TypeScript Interface

```typescript
interface DashboardStats {
  totalEstimations: number;
  pendingQuotes: number;
  approvedQuotes: number;
  totalValue: number;
}

interface RecentEstimation {
  id: string;
  partName: string;
  customerName: string;
  status: 'draft' | 'completed' | 'quoted';
  createdAt: Date;
  totalCost: number;
}
```

#### Component Structure

```typescript
export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEstimations, setRecentEstimations] = useState<RecentEstimation[]>([]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title={`Welcome back, ${user?.displayName}`}
        description="Here's an overview of your estimation activity"
      />

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Estimations"
          value={stats?.totalEstimations || 0}
          icon={<FileText />}
          trend={{ value: 12, direction: 'up' }}
        />
        <StatCard
          title="Pending Quotes"
          value={stats?.pendingQuotes || 0}
          icon={<Clock />}
          variant="warning"
        />
        <StatCard
          title="Approved Quotes"
          value={stats?.approvedQuotes || 0}
          icon={<CheckCircle />}
          variant="success"
        />
        <StatCard
          title="Total Value"
          value={formatCurrency(stats?.totalValue || 0)}
          icon={<DollarSign />}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Estimations</CardTitle>
        </CardHeader>
        <CardContent>
          <RecentEstimationsTable data={recentEstimations} />
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <CostBreakdownChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <MonthlyTrendsChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

#### Subcomponents

**QuickActions**
```typescript
function QuickActions() {
  const quickActions = [
    {
      title: 'New Estimation',
      description: 'Create a new cost estimation',
      icon: <Plus />,
      href: '/estimations/new',
      variant: 'default' as const,
    },
    {
      title: 'View Quotes',
      description: 'Review and manage quotes',
      icon: <FileText />,
      href: '/quotes',
      variant: 'outline' as const,
    },
    {
      title: 'Master Data',
      description: 'Update rates and parameters',
      icon: <Database />,
      href: '/master-data',
      variant: 'outline' as const,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {quickActions.map((action) => (
        <Card key={action.title} className="hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <Link href={action.href} className="block">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-primary-100 text-primary-600">
                  {action.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

---

### 3. Master Table Pages (11 Templates)

**Location**: `/app/(dashboard)/master-data/[entity]/page.tsx`

#### TypeScript Interface

```typescript
interface MasterTablePageProps<T> {
  title: string;
  description: string;
  columns: ColumnDef<T>[];
  fetchData: () => Promise<T[]>;
  onCreate?: (data: Partial<T>) => Promise<void>;
  onUpdate?: (id: string, data: Partial<T>) => Promise<void>;
  onDelete?: (id: string) => Promise<void>;
  schema: z.ZodSchema<T>;
  entityName: string;
}
```

#### Generic Master Table Component

```typescript
export default function MasterTablePage<T extends { id: string }>({
  title,
  description,
  columns,
  fetchData,
  onCreate,
  onUpdate,
  onDelete,
  schema,
  entityName,
}: MasterTablePageProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await fetchData();
      setData(result);
    } catch (error) {
      toast.error(`Failed to load ${entityName}s`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={title}
        description={description}
      >
        {onCreate && (
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="mr-2" size={16} />
            Add {entityName}
          </Button>
        )}
      </PageHeader>

      {/* Data Table */}
      {loading ? (
        <LoadingSkeleton count={5} />
      ) : data.length === 0 ? (
        <EmptyState
          title={`No ${entityName}s found`}
          description={`Get started by creating your first ${entityName}`}
          action={
            onCreate && (
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="mr-2" size={16} />
                Add {entityName}
              </Button>
            )
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={data}
          onEdit={setEditingItem}
          onDelete={onDelete}
        />
      )}

      {/* Create/Edit Modal */}
      {onCreate && (
        <MasterDataModal
          isOpen={isCreateModalOpen || !!editingItem}
          onClose={() => {
            setIsCreateModalOpen(false);
            setEditingItem(null);
          }}
          onSubmit={async (data) => {
            if (editingItem) {
              await onUpdate?.(editingItem.id, data);
            } else {
              await onCreate(data);
            }
            await loadData();
          }}
          initialData={editingItem}
          schema={schema}
          title={editingItem ? `Edit ${entityName}` : `Add ${entityName}`}
        />
      )}
    </div>
  );
}
```

#### Example: Material Grades Page

```typescript
// /app/(dashboard)/master-data/materials/page.tsx

export default function MaterialGradesPage() {
  const columns: ColumnDef<MaterialGradeMaster>[] = [
    {
      accessorKey: 'grade',
      header: 'Grade',
    },
    {
      accessorKey: 'density',
      header: 'Density (g/cm³)',
      cell: ({ row }) => row.original.density.toFixed(2),
    },
    {
      accessorKey: 'costMultiplier',
      header: 'Cost Multiplier',
      cell: ({ row }) => row.original.costMultiplier.toFixed(2),
    },
    {
      accessorKey: 'typicalApplication',
      header: 'Typical Application',
    },
    {
      id: 'actions',
      cell: ({ row }) => <TableRowActions row={row} />,
    },
  ];

  return (
    <MasterTablePage
      title="Material Grades"
      description="Manage aluminum alloy grades and their properties"
      columns={columns}
      fetchData={async () => {
        return await getMaterialGrades();
      }}
      onCreate={async (data) => {
        await createMaterialGrade(data);
      }}
      onUpdate={async (id, data) => {
        await updateMaterialGrade(id, data);
      }}
      onDelete={async (id) => {
        await deleteMaterialGrade(id);
      }}
      schema={materialGradeSchema}
      entityName="Material Grade"
    />
  );
}
```

---

## Shared Components

### 1. StatCard

**Location**: `/components/shared/StatCard.tsx`

#### TypeScript Interface

```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  variant?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
}
```

#### Component Structure

```typescript
export default function StatCard({
  title,
  value,
  icon,
  trend,
  variant = 'default',
  className,
}: StatCardProps) {
  const variantStyles = {
    default: 'bg-white',
    success: 'bg-green-50 border-green-200',
    warning: 'bg-yellow-50 border-yellow-200',
    danger: 'bg-red-50 border-red-200',
  };

  return (
    <Card className={cn(variantStyles[variant], className)}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {trend && (
              <div className="flex items-center mt-2">
                <TrendIcon direction={trend.direction} />
                <span className={cn(
                  "text-sm font-medium ml-1",
                  trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
                )}>
                  {trend.value}%
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            )}
          </div>
          {icon && (
            <div className="p-3 rounded-lg bg-primary-100 text-primary-600">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function TrendIcon({ direction }: { direction: 'up' | 'down' }) {
  return direction === 'up' ? (
    <TrendingUp size={16} className="text-green-600" />
  ) : (
    <TrendingDown size={16} className="text-red-600" />
  );
}
```

#### Usage Example

```typescript
<StatCard
  title="Total Revenue"
  value="$45,231"
  icon={<DollarSign />}
  trend={{ value: 12, direction: 'up' }}
/>
```

---

### 2. DataTable

**Location**: `/components/shared/DataTable.tsx`

#### TypeScript Interface

```typescript
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  onEdit?: (row: TData) => void;
  onDelete?: (id: string) => void;
  pagination?: boolean;
  pageSize?: number;
}
```

#### Component Structure

```typescript
'use client';

import { useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  ColumnDef,
  ColumnFiltersState,
  SortingState,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = 'Search...',
  pagination = true,
  pageSize = 20,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: pagination ? getPaginationRowModel() : undefined,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize,
      },
    },
  });

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      {searchKey && (
        <div className="flex items-center justify-between">
          <Input
            placeholder={searchPlaceholder}
            value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn(searchKey)?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
          />
        </div>
      )}

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <DataTablePagination table={table} />
      )}
    </div>
  );
}
```

#### Pagination Component

```typescript
function DataTablePagination({ table }) {
  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex-1 text-sm text-gray-500">
        {table.getFilteredSelectedRowModel().rows.length} of{' '}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Page {table.getState().pagination.pageIndex + 1} of{' '}
          {table.getPageCount()}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
```

---

### 3. PageHeader

**Location**: `/components/shared/PageHeader.tsx`

#### TypeScript Interface

```typescript
interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}
```

#### Component Structure

```typescript
export default function PageHeader({
  title,
  description,
  children,
  breadcrumbs,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={index}>
                <BreadcrumbItem>
                  {item.href ? (
                    <BreadcrumbLink asChild>
                      <Link href={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      )}

      {/* Header Content */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h1>
          {description && (
            <p className="text-gray-500">{description}</p>
          )}
        </div>
        {children && <div className="flex items-center space-x-2">{children}</div>}
      </div>
    </div>
  );
}
```

#### Usage Example

```typescript
<PageHeader
  title="Estimations"
  description="Manage and track all your cost estimations"
  breadcrumbs={[
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Estimations' },
  ]}
>
  <Button asChild>
    <Link href="/estimations/new">
      <Plus className="mr-2" size={16} />
      New Estimation
    </Link>
  </Button>
</PageHeader>
```

---

### 4. EmptyState

**Location**: `/components/ui/empty.tsx`

#### TypeScript Interface

```typescript
interface EmptyStateProps extends React.ComponentProps<"div"> {
  variant?: 'default' | 'icon';
}

interface EmptyHeaderProps extends React.ComponentProps<"div"> {}
interface EmptyMediaProps extends React.ComponentProps<"div"> {
  variant?: 'default' | 'icon';
}
interface EmptyTitleProps extends React.ComponentProps<"div"> {}
interface EmptyDescriptionProps extends React.ComponentProps<"p"> {}
interface EmptyContentProps extends React.ComponentProps<"div"> {}
```

#### Component Structure

```typescript
import { FileQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EmptyStateExample() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileQuestion />
        </EmptyMedia>
        <EmptyTitle>No estimations found</EmptyTitle>
        <EmptyDescription>
          Get started by creating your first cost estimation
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link href="/estimations/new">
            <Plus className="mr-2" size={16} />
            Create Estimation
          </Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
```

#### Variants

**With Icon**
```typescript
<EmptyMedia variant="icon">
  <FileQuestion />
</EmptyMedia>
```

**With Image**
```typescript
<EmptyMedia>
  <img src="/empty-state.svg" alt="" className="w-48 h-48" />
</EmptyMedia>
```

---

### 5. LoadingSkeleton

**Location**: `/components/ui/skeleton.tsx`

#### TypeScript Interface

```typescript
interface SkeletonProps extends React.ComponentProps<"div"> {}

interface LoadingSkeletonProps {
  count?: number;
  type?: 'card' | 'table' | 'list';
  className?: string;
}
```

#### Component Structure

```typescript
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export function LoadingSkeleton({
  count = 3,
  type = 'card',
  className
}: LoadingSkeletonProps) {
  if (type === 'table') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex space-x-4">
            <Skeleton className="h-12 w-12 rounded-md" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  // Card type (default)
  return (
    <div className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="h-[200px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
```

#### Usage Example

```typescript
{loading ? (
  <LoadingSkeleton count={6} type="card" />
) : (
  <EstimationGrid data={estimations} />
)}
```

---

## Form Components

### 1. FormField Components

**Location**: `/components/ui/field.tsx` and `/components/ui/form.tsx`

#### TypeScript Interface

```typescript
// From react-hook-form
interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends ControllerProps<TFieldValues, TName> {}

interface FormItemProps extends React.ComponentProps<"div"> {}
interface FormLabelProps extends React.ComponentProps<typeof LabelPrimitive.Root> {}
interface FormControlProps extends React.ComponentProps<typeof Slot> {}
interface FormDescriptionProps extends React.ComponentProps<"p"> {}
interface FormMessageProps extends React.ComponentProps<"p"> {}
```

#### Component Structure

```typescript
// Example form using React Hook Form + Zod
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
  partName: z.string().min(1, 'Part name is required'),
  drawingNumber: z.string().min(1, 'Drawing number is required'),
  customerName: z.string().min(1, 'Customer name is required'),
  annualQuantity: z.number().positive('Must be positive'),
  batchSize: z.number().positive('Must be positive'),
});

type FormData = z.infer<typeof formSchema>;

export default function ProjectInfoForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      partName: '',
      drawingNumber: '',
      customerName: '',
      annualQuantity: 0,
      batchSize: 0,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="partName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Part Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter part name" {...field} />
              </FormControl>
              <FormDescription>
                The name of the component or part
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="annualQuantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Annual Quantity</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter quantity"
                  {...field}
                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
```

---

### 2. EstimationWizard (Specification)

**Location**: `/components/features/estimation/EstimationWizard.tsx`

#### TypeScript Interface

```typescript
interface EstimationWizardProps {
  initialData?: Partial<Estimation>;
  onComplete: (estimation: Estimation) => Promise<void>;
  onSaveDraft?: (draft: Partial<Estimation>) => Promise<void>;
}

interface WizardStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<StepComponentProps>;
  validation: z.ZodSchema;
  optional?: boolean;
}

interface StepComponentProps {
  data: Partial<Estimation>;
  onChange: (updates: Partial<Estimation>) => void;
  onNext: () => void;
  onPrevious: () => void;
  errors?: Record<string, string>;
}
```

#### Component Structure

```typescript
const wizardSteps: WizardStep[] = [
  {
    id: 'project-info',
    title: 'Project Information',
    description: 'Basic project details and requirements',
    component: ProjectInfoStep,
    validation: projectInfoSchema,
  },
  {
    id: 'uploads',
    title: 'File Uploads',
    description: 'Upload drawings and specifications',
    component: UploadStep,
    validation: uploadSchema,
  },
  {
    id: 'material',
    title: 'Material Selection',
    description: 'Select material grade and specifications',
    component: MaterialStep,
    validation: materialSelectionSchema,
  },
  // ... 7 more steps
];

export default function EstimationWizard({
  initialData,
  onComplete,
  onSaveDraft,
}: EstimationWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<Partial<Estimation>>(initialData || {});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-save draft every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (onSaveDraft && Object.keys(data).length > 0) {
        onSaveDraft(data);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [data, onSaveDraft]);

  const handleNext = async () => {
    // Validate current step
    const step = wizardSteps[currentStep];
    try {
      await step.validation.parseAsync(data);
      setErrors({});
      setCurrentStep((prev) => Math.min(prev + 1, wizardSteps.length - 1));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path.length > 0) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleComplete = async () => {
    // Validate all steps
    // Calculate costs
    // Submit estimation
    await onComplete(data as Estimation);
  };

  const CurrentStepComponent = wizardSteps[currentStep].component;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Indicator */}
      <WizardProgress
        steps={wizardSteps}
        currentStep={currentStep}
        onStepClick={setCurrentStep}
      />

      {/* Step Content */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>{wizardSteps[currentStep].title}</CardTitle>
          <CardDescription>
            {wizardSteps[currentStep].description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CurrentStepComponent
            data={data}
            onChange={(updates) => setData({ ...data, ...updates })}
            onNext={handleNext}
            onPrevious={handlePrevious}
            errors={errors}
          />
        </CardContent>
      </Card>

      {/* Cost Preview */}
      <CostPreview estimation={data} />

      {/* Navigation */}
      <WizardNavigation
        currentStep={currentStep}
        totalSteps={wizardSteps.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onComplete={handleComplete}
      />
    </div>
  );
}
```

#### Wizard Sub-Components

**WizardProgress**
```typescript
function WizardProgress({ steps, currentStep, onStepClick }) {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "flex items-center",
              index !== steps.length - 1 && "flex-1"
            )}
          >
            <button
              onClick={() => index < currentStep && onStepClick(index)}
              disabled={index > currentStep}
              className={cn(
                "group flex items-center w-full",
                index <= currentStep && "cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                  index < currentStep && "bg-primary-600 border-primary-600",
                  index === currentStep && "border-primary-600 text-primary-600",
                  index > currentStep && "border-gray-300 text-gray-500"
                )}
              >
                {index < currentStep ? (
                  <Check className="w-5 h-5 text-white" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </span>
              <span className="ml-3 text-sm font-medium hidden lg:block">
                {step.title}
              </span>
            </button>
            {index !== steps.length - 1 && (
              <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

**CostPreview**
```typescript
function CostPreview({ estimation }: { estimation: Partial<Estimation> }) {
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown | null>(null);

  useEffect(() => {
    // Calculate cost in real-time as user fills the form
    if (isEstimationComplete(estimation)) {
      const breakdown = calculateTotalCost(estimation as Estimation);
      setCostBreakdown(breakdown);
    }
  }, [estimation]);

  if (!costBreakdown) {
    return null;
  }

  return (
    <Card className="mt-8 bg-primary-50 border-primary-200">
      <CardHeader>
        <CardTitle className="text-lg">Cost Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Raw Material</span>
            <span className="font-medium">
              {formatCurrency(costBreakdown.rawMaterialCost)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Conversion</span>
            <span className="font-medium">
              {formatCurrency(costBreakdown.conversionCost)}
            </span>
          </div>
          {/* More line items */}
          <Separator className="my-2" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total Cost Per Unit</span>
            <span className="text-primary-600">
              {formatCurrency(costBreakdown.totalCostPerUnit)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

---

## UI Primitives

### Button Component

**Location**: `/components/ui/button.tsx`

#### TypeScript Interface

```typescript
interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
  asChild?: boolean;
}
```

#### Variants

```typescript
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md gap-1.5 px-3",
        lg: "h-10 rounded-md px-6",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

#### Usage Examples

```typescript
// Default button
<Button>Click me</Button>

// Variant examples
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost">Ghost</Button>

// Size examples
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// Icon button
<Button size="icon">
  <Plus size={16} />
</Button>

// As link
<Button asChild>
  <Link href="/dashboard">Go to Dashboard</Link>
</Button>

// With loading state
<Button disabled={loading}>
  {loading && <Spinner className="mr-2" />}
  Submit
</Button>
```

---

### Card Component

**Location**: `/components/ui/card.tsx`

#### TypeScript Interface

```typescript
interface CardProps extends React.ComponentProps<"div"> {}
interface CardHeaderProps extends React.ComponentProps<"div"> {}
interface CardTitleProps extends React.ComponentProps<"div"> {}
interface CardDescriptionProps extends React.ComponentProps<"div"> {}
interface CardContentProps extends React.ComponentProps<"div"> {}
interface CardFooterProps extends React.ComponentProps<"div"> {}
interface CardActionProps extends React.ComponentProps<"div"> {}
```

#### Component Structure

```typescript
function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  );
}
```

#### Usage Example

```typescript
<Card>
  <CardHeader>
    <CardTitle>Material Grades</CardTitle>
    <CardDescription>
      Manage aluminum alloy grades
    </CardDescription>
    <CardAction>
      <Button size="sm">Add Grade</Button>
    </CardAction>
  </CardHeader>
  <CardContent>
    <MaterialGradesTable />
  </CardContent>
  <CardFooter>
    <p className="text-sm text-gray-500">Last updated 2 hours ago</p>
  </CardFooter>
</Card>
```

---

### Input Component

**Location**: `/components/ui/input.tsx`

#### TypeScript Interface

```typescript
interface InputProps extends React.ComponentProps<"input"> {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
}
```

#### Component Structure

```typescript
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
          "border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs",
          "transition-[color,box-shadow] outline-none",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
```

#### Usage Examples

```typescript
// Basic input
<Input placeholder="Enter text" />

// With label
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>

// With error state
<Input aria-invalid="true" placeholder="Invalid input" />

// Disabled
<Input disabled placeholder="Disabled" />

// With react-hook-form
<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input placeholder="Enter email" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

---

### Badge Component

**Location**: `/components/ui/badge.tsx`

#### TypeScript Interface

```typescript
interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  asChild?: boolean;
}
```

#### Variants

```typescript
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive: "border-transparent bg-destructive text-white",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);
```

#### Usage Examples

```typescript
// Status badges
<Badge variant="default">Active</Badge>
<Badge variant="secondary">Pending</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Draft</Badge>

// With icon
<Badge>
  <CheckCircle className="mr-1" size={12} />
  Completed
</Badge>

// As link
<Badge asChild variant="outline">
  <Link href="/settings">Settings</Link>
</Badge>
```

---

## Accessibility Guidelines

### General Principles

1. **Semantic HTML**: Use appropriate HTML elements (`<button>`, `<nav>`, `<main>`, etc.)
2. **Keyboard Navigation**: All interactive elements must be keyboard accessible
3. **Focus Management**: Clear focus indicators on all interactive elements
4. **ARIA Attributes**: Use ARIA labels, roles, and states where needed
5. **Color Contrast**: Minimum 4.5:1 ratio for text (WCAG AA)
6. **Screen Reader Support**: Descriptive labels and announcements

### Component-Specific Guidelines

#### Buttons
```typescript
// Icon-only buttons need aria-label
<button aria-label="Close dialog">
  <X size={16} />
</button>

// Loading state announcement
<button disabled={loading} aria-busy={loading}>
  {loading && <span className="sr-only">Loading...</span>}
  Submit
</button>
```

#### Forms
```typescript
// Associate labels with inputs
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// Error messages linked to inputs
<input
  id="email"
  aria-invalid={!!error}
  aria-describedby={error ? "email-error" : undefined}
/>
{error && <p id="email-error" role="alert">{error}</p>}
```

#### Navigation
```typescript
// Accessible navigation
<nav aria-label="Main navigation">
  <ul>
    <li>
      <a href="/dashboard" aria-current={isActive ? "page" : undefined}>
        Dashboard
      </a>
    </li>
  </ul>
</nav>
```

#### Modals/Dialogs
```typescript
// Modal accessibility
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent aria-describedby="dialog-description">
    <DialogHeader>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogDescription id="dialog-description">
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

#### Tables
```typescript
// Data table accessibility
<table>
  <caption>List of estimations</caption>
  <thead>
    <tr>
      <th scope="col">Part Name</th>
      <th scope="col">Customer</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    {/* rows */}
  </tbody>
</table>
```

---

## Conclusion

This component specification provides a comprehensive blueprint for building all UI components in the Estimation Costing Application. Key takeaways:

1. **Type Safety**: All components use TypeScript with strict typing
2. **Consistency**: Design tokens and CVA ensure consistent styling
3. **Composability**: Components built from smaller, reusable pieces
4. **Accessibility**: WCAG 2.1 AA compliance throughout
5. **Performance**: Optimized rendering with React best practices
6. **Developer Experience**: Clear interfaces, examples, and documentation

### Next Steps for Implementation

1. Set up component library structure
2. Implement UI primitives (Button, Input, Card, etc.)
3. Build layout components (Navbar, Sidebar, DashboardLayout)
4. Create shared components (StatCard, DataTable, PageHeader)
5. Develop feature-specific components (EstimationWizard, QuoteGenerator)
6. Write comprehensive tests for each component
7. Document with Storybook or similar tool

---

*Component Specifications Complete*
*Version: 1.0*
*Last Updated: 2025-10-15*
