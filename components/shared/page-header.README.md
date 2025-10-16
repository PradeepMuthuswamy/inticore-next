# PageHeader Component

A reusable, fully-featured page header component for consistent page headers across your Next.js application.

## Features

- **Page Title (h1)**: Large, bold heading for the page
- **Optional Description**: Supporting text below the title
- **Breadcrumb Navigation**: Using shadcn/ui Breadcrumb component with Next.js Link integration
- **Action Buttons**: Flexible action buttons with multiple variants on the right side
- **Responsive Design**: Automatically stacks on mobile devices
- **TypeScript Support**: Fully typed with exported interfaces
- **Customizable**: Support for custom className and multiple button variants

## Installation

The component is already installed at:
```
/Users/pradeepmuthuswamy/Developer/Projects/inticore-next/components/shared/page-header.tsx
```

## Basic Usage

```tsx
import { PageHeader } from "@/components/shared/page-header"

export default function MyPage() {
  return (
    <div className="container py-6">
      <PageHeader title="Dashboard" />
      {/* Your page content */}
    </div>
  )
}
```

## Props

### PageHeaderProps

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | Yes | The main page title (h1) |
| `description` | `string` | No | Optional description text below the title |
| `breadcrumbs` | `BreadcrumbItem[]` | No | Array of breadcrumb items for navigation |
| `actions` | `PageHeaderAction[]` | No | Array of action buttons to display on the right |
| `className` | `string` | No | Additional CSS classes for the root element |

### BreadcrumbItem

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `label` | `string` | Yes | The text to display for the breadcrumb |
| `href` | `string` | No | The link URL (omit for current page) |

### PageHeaderAction

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `label` | `string` | Yes | The button text |
| `onClick` | `() => void` | No | Click handler (for button actions) |
| `href` | `string` | No | Link URL (uses Next.js Link) |
| `icon` | `React.ReactNode` | No | Optional icon (e.g., from lucide-react) |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | No | Button style variant (default: "default") |
| `disabled` | `boolean` | No | Whether the button is disabled |

## Examples

### With Description

```tsx
<PageHeader
  title="Dashboard"
  description="Welcome to your dashboard. View your analytics and recent activity."
/>
```

### With Breadcrumbs

```tsx
<PageHeader
  title="User Profile"
  description="Manage your user profile settings"
  breadcrumbs={[
    { label: "Home", href: "/" },
    { label: "Settings", href: "/settings" },
    { label: "Profile" }, // No href for current page
  ]}
/>
```

### With Action Buttons

```tsx
import { Plus, Download } from "lucide-react"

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
```

### Complete Example

```tsx
import { Plus, Download, Settings } from "lucide-react"
import { PageHeader } from "@/components/shared/page-header"

export default function OrdersPage() {
  return (
    <div className="container mx-auto py-6">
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

      {/* Page content */}
      <div className="mt-6">
        {/* Your page content here */}
      </div>
    </div>
  )
}
```

### Link-based Actions

Actions can use either `onClick` for button behavior or `href` for navigation:

```tsx
<PageHeader
  title="Customers"
  actions={[
    {
      label: "Add Customer",
      href: "/customers/new", // Uses Next.js Link
    },
  ]}
/>
```

### Button Variants

The component supports all standard button variants:

```tsx
<PageHeader
  title="Settings"
  actions={[
    { label: "Cancel", variant: "ghost", onClick: handleCancel },
    { label: "Reset", variant: "destructive", onClick: handleReset },
    { label: "Save", variant: "default", onClick: handleSave },
  ]}
/>
```

## Responsive Behavior

- **Desktop (md and up)**: Title and actions are side-by-side
- **Mobile (< md)**: Title and actions stack vertically
- **Actions**: Always wrap if there are too many to fit in one line

## Styling

The component uses Tailwind CSS classes and follows the shadcn/ui design system. You can customize it by:

1. Adding a `className` prop for additional styling
2. Modifying the component directly in `/components/shared/page-header.tsx`
3. Using the existing CSS variables from your theme

## Accessibility

- The h1 element is properly used for the page title
- Breadcrumb navigation uses semantic HTML with proper ARIA labels
- Buttons have proper focus states
- Disabled actions are properly marked with `aria-disabled`
- Icons are sized appropriately for readability

## Dependencies

- Next.js (for `next/link`)
- shadcn/ui Breadcrumb component
- lucide-react (for icons, optional)
- Tailwind CSS
- class-variance-authority (via cn utility)

## TypeScript

All interfaces are exported for use in your application:

```tsx
import type {
  PageHeaderProps,
  BreadcrumbItem,
  PageHeaderAction
} from "@/components/shared/page-header"
```

## More Examples

See `/components/shared/page-header.example.tsx` for additional usage examples including:
- Basic usage
- With description
- With breadcrumbs
- With actions
- Link-based actions
- Disabled actions
- Multiple button variants
- Complete responsive example
- Full page implementation

## Support

For issues or questions about this component, please refer to:
- shadcn/ui documentation: https://ui.shadcn.com
- Next.js documentation: https://nextjs.org/docs
- Lucide icons: https://lucide.dev
