/**
 * PageHeader Component Usage Examples
 *
 * This file demonstrates various ways to use the PageHeader component
 */

import { Plus, Download, Settings } from "lucide-react"
import { PageHeader } from "./page-header"

// Example 1: Basic usage with just title
export function BasicExample() {
  return <PageHeader title="Dashboard" />
}

// Example 2: With description
export function WithDescriptionExample() {
  return (
    <PageHeader
      title="Dashboard"
      description="Welcome to your dashboard. View your analytics and recent activity."
    />
  )
}

// Example 3: With breadcrumbs
export function WithBreadcrumbsExample() {
  return (
    <PageHeader
      title="User Profile"
      description="Manage your user profile settings"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Settings", href: "/settings" },
        { label: "Profile" }, // No href for current page
      ]}
    />
  )
}

// Example 4: With action buttons
export function WithActionsExample() {
  return (
    <PageHeader
      title="Products"
      description="Manage your product catalog"
      actions={[
        {
          label: "Add Product",
          icon: <Plus className="size-4" />,
          onClick: () => console.log("Add product clicked"),
        },
        {
          label: "Export",
          icon: <Download className="size-4" />,
          variant: "outline",
          onClick: () => console.log("Export clicked"),
        },
      ]}
    />
  )
}

// Example 5: Complete example with all features
export function CompleteExample() {
  return (
    <PageHeader
      title="Order Management"
      description="View and manage all customer orders"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Sales", href: "/sales" },
        { label: "Orders" },
      ]}
      actions={[
        {
          label: "Settings",
          icon: <Settings className="size-4" />,
          variant: "ghost",
          onClick: () => console.log("Settings clicked"),
        },
        {
          label: "Export Orders",
          icon: <Download className="size-4" />,
          variant: "outline",
          onClick: () => console.log("Export clicked"),
        },
        {
          label: "New Order",
          icon: <Plus className="size-4" />,
          variant: "default",
          href: "/orders/new",
        },
      ]}
    />
  )
}

// Example 6: With link-based action
export function WithLinkActionExample() {
  return (
    <PageHeader
      title="Customers"
      description="Manage your customer database"
      actions={[
        {
          label: "Add Customer",
          icon: <Plus className="size-4" />,
          href: "/customers/new", // Uses Next.js Link
        },
      ]}
    />
  )
}

// Example 7: With disabled action
export function WithDisabledActionExample() {
  return (
    <PageHeader
      title="Reports"
      description="Generate and download reports"
      actions={[
        {
          label: "Generate Report",
          icon: <Download className="size-4" />,
          onClick: () => console.log("Generate report"),
          disabled: true,
        },
      ]}
    />
  )
}

// Example 8: With multiple action variants
export function WithMultipleVariantsExample() {
  return (
    <PageHeader
      title="Settings"
      description="Configure your application settings"
      actions={[
        {
          label: "Cancel",
          variant: "ghost",
          onClick: () => console.log("Cancel clicked"),
        },
        {
          label: "Reset",
          variant: "destructive",
          onClick: () => console.log("Reset clicked"),
        },
        {
          label: "Save Changes",
          variant: "default",
          onClick: () => console.log("Save clicked"),
        },
      ]}
    />
  )
}

// Example 9: Responsive layout demonstration
export function ResponsiveExample() {
  return (
    <PageHeader
      title="Analytics Dashboard"
      description="Track your key metrics and performance indicators. Actions will stack on mobile devices."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Analytics" },
      ]}
      actions={[
        {
          label: "Filter",
          variant: "outline",
          onClick: () => console.log("Filter clicked"),
        },
        {
          label: "Export CSV",
          icon: <Download className="size-4" />,
          variant: "outline",
          onClick: () => console.log("Export CSV"),
        },
        {
          label: "Export PDF",
          icon: <Download className="size-4" />,
          variant: "outline",
          onClick: () => console.log("Export PDF"),
        },
        {
          label: "Settings",
          icon: <Settings className="size-4" />,
          variant: "default",
          onClick: () => console.log("Settings clicked"),
        },
      ]}
    />
  )
}

// Example 10: Usage in a page component
export function PageExample() {
  return (
    <div className="container mx-auto py-6">
      <PageHeader
        title="Users"
        description="Manage system users and permissions"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Administration", href: "/admin" },
          { label: "Users" },
        ]}
        actions={[
          {
            label: "Import Users",
            icon: <Download className="size-4" />,
            variant: "outline",
            onClick: () => console.log("Import users"),
          },
          {
            label: "Add User",
            icon: <Plus className="size-4" />,
            onClick: () => console.log("Add user"),
          },
        ]}
      />

      {/* Page content goes here */}
      <div className="mt-6">
        <p className="text-muted-foreground">Your page content...</p>
      </div>
    </div>
  )
}
