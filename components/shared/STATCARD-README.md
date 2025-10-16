# StatCard Component

A reusable, responsive dashboard statistic card component built with React, TypeScript, and shadcn/ui components.

## Features

- Display metrics with title, value, and icon
- Trend indicators with up/down arrows (green for positive, red for negative)
- Optional description/subtitle
- Loading state with skeleton UI
- Fully typed with TypeScript
- Responsive design
- Hover effects
- Accessible with ARIA labels

## Installation

The component is already installed in the project. It uses the following dependencies:

- `lucide-react` - For icons
- `@/components/ui/card` - shadcn/ui Card component
- `@/components/ui/skeleton` - shadcn/ui Skeleton component
- `@/lib/utils` - Utility functions (cn for className merging)

## Usage

### Basic Usage

```tsx
import { StatCard } from "@/components/shared/stat-card"
import { FileText } from "lucide-react"

export function MyDashboard() {
  return (
    <StatCard
      title="Total Quotes"
      value="1,234"
      icon={FileText}
      trend="up"
      trendValue="12%"
    />
  )
}
```

### With Description

```tsx
<StatCard
  title="Revenue"
  value="$45,231.89"
  icon={DollarSign}
  trend="up"
  trendValue="20.1%"
  description="Year to date"
/>
```

### Without Trend

```tsx
<StatCard
  title="Pending Orders"
  value="12"
  icon={ShoppingCart}
/>
```

### Loading State (Using isLoading prop)

```tsx
<StatCard
  title="API Calls"
  value="0"
  icon={Activity}
  isLoading={true}
/>
```

### Loading State (Using StatCardSkeleton)

```tsx
import { StatCardSkeleton } from "@/components/shared/stat-card"

<StatCardSkeleton />
```

### Grid Layout (Typical Dashboard Usage)

```tsx
import { StatCard } from "@/components/shared/stat-card"
import { FileText, Users, DollarSign, ShoppingCart } from "lucide-react"

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Quotes"
        value="1,234"
        icon={FileText}
        trend="up"
        trendValue="12%"
      />
      <StatCard
        title="Active Users"
        value="573"
        icon={Users}
        trend="down"
        trendValue="3.2%"
      />
      <StatCard
        title="Revenue"
        value="$45,231.89"
        icon={DollarSign}
        trend="up"
        trendValue="20.1%"
      />
      <StatCard
        title="Orders"
        value="89"
        icon={ShoppingCart}
        trend="up"
        trendValue="5.0%"
      />
    </div>
  )
}
```

### With Data Fetching

```tsx
import { StatCard } from "@/components/shared/stat-card"
import { FileText, Users, DollarSign, ShoppingCart } from "lucide-react"

export function DashboardStats() {
  const { data, isLoading } = useMetrics() // Your data fetching hook

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <StatCard
            key={i}
            title=""
            value=""
            icon={FileText}
            isLoading={true}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Quotes"
        value={data.quotes.toLocaleString()}
        icon={FileText}
        trend={data.quotesTrend > 0 ? "up" : "down"}
        trendValue={`${Math.abs(data.quotesTrend)}%`}
      />
      {/* More cards... */}
    </div>
  )
}
```

## Props

### StatCardProps

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | Yes | - | The title/label for the statistic |
| `value` | `string \| number` | Yes | - | The main value to display |
| `icon` | `LucideIcon` | Yes | - | Lucide icon component to display |
| `trend` | `"up" \| "down"` | No | - | Trend direction (up = green, down = red) |
| `trendValue` | `string` | No | - | The trend value to display (e.g., "12%", "+5.2%") |
| `description` | `string` | No | - | Optional description or subtitle |
| `isLoading` | `boolean` | No | `false` | Show loading skeleton state |
| `className` | `string` | No | - | Additional CSS classes for the card |

### StatCardSkeletonProps

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `className` | `string` | No | - | Additional CSS classes for the skeleton card |

## Styling

The component uses Tailwind CSS classes and respects your theme configuration:

- **Text Colors**: Uses `text-muted-foreground`, `text-primary`
- **Background Colors**: Uses `bg-primary/10` for icon container
- **Trend Colors**:
  - Up: `text-green-600 dark:text-green-500`
  - Down: `text-red-600 dark:text-red-500`
- **Hover Effects**: `hover:shadow-md` with smooth transitions
- **Responsive**: Text scales on smaller screens (`text-2xl sm:text-3xl`)

### Custom Styling

You can customize the appearance using the `className` prop:

```tsx
<StatCard
  title="Custom Styled Card"
  value="100"
  icon={Activity}
  className="border-primary bg-primary/5"
/>
```

## Accessibility

The component follows accessibility best practices:

- Icons have `aria-hidden="true"` attribute
- Semantic HTML structure
- Proper color contrast for text
- Keyboard navigation support (inherited from Card component)

## Available Icons

You can use any icon from `lucide-react`. Popular choices for metrics:

- `FileText` - Documents, quotes, files
- `Users` - Users, customers, team members
- `DollarSign` - Revenue, sales, money
- `ShoppingCart` - Orders, purchases, cart
- `TrendingUp` - Growth, increases
- `TrendingDown` - Decreases, declines
- `Activity` - Activity, engagement, metrics
- `Clock` - Time-based metrics
- `CheckCircle` - Completed items
- `AlertCircle` - Alerts, warnings

## Examples

See `stat-card-example.tsx` for comprehensive usage examples.

## File Location

- Component: `/components/shared/stat-card.tsx`
- Examples: `/components/shared/stat-card-example.tsx`
- Export: `/components/shared/index.ts`

## TypeScript

The component is fully typed with TypeScript. Import the types as needed:

```tsx
import type { StatCardProps } from "@/components/shared/stat-card"
```

## Notes

- The trend text "from last period" is hardcoded. You can modify this in the component if needed.
- Values should be pre-formatted (e.g., use `toLocaleString()` for numbers with commas).
- The component uses the Card component from shadcn/ui, which has a default gap of `gap-6` and padding of `py-6`.
