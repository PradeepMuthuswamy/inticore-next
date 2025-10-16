/**
 * Example usage of the StatCard component
 *
 * This file demonstrates various use cases for the StatCard component.
 * Delete this file or move it to a documentation folder once you're familiar with the usage.
 */

import { StatCard, StatCardSkeleton } from "./stat-card"
import {
  FileText,
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Activity
} from "lucide-react"

export function StatCardExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Example 1: Basic stat card with upward trend */}
      <StatCard
        title="Total Quotes"
        value="1,234"
        icon={FileText}
        trend="up"
        trendValue="12%"
      />

      {/* Example 2: Stat card with downward trend */}
      <StatCard
        title="Active Users"
        value="573"
        icon={Users}
        trend="down"
        trendValue="3.2%"
      />

      {/* Example 3: Stat card with custom description */}
      <StatCard
        title="Revenue"
        value="$45,231.89"
        icon={DollarSign}
        trend="up"
        trendValue="20.1%"
        description="Year to date"
      />

      {/* Example 4: Stat card without trend */}
      <StatCard
        title="Pending Orders"
        value="12"
        icon={ShoppingCart}
      />

      {/* Example 5: Stat card with large number */}
      <StatCard
        title="Total Sales"
        value="2.4M"
        icon={TrendingUp}
        trend="up"
        trendValue="8.3%"
        description="All time"
      />

      {/* Example 6: Loading state using isLoading prop */}
      <StatCard
        title="API Calls"
        value="0"
        icon={Activity}
        isLoading={true}
      />

      {/* Example 7: Loading state using StatCardSkeleton component */}
      <StatCardSkeleton />

      {/* Example 8: Stat card with custom className */}
      <StatCard
        title="Conversion Rate"
        value="3.24%"
        icon={Activity}
        trend="up"
        trendValue="0.5%"
        className="border-primary"
      />
    </div>
  )
}

/**
 * Example: Using StatCard in a dashboard with data fetching
 */
export function DashboardStatsExample() {
  // Simulating loading state
  const isLoading = false

  // Example metrics data
  const metrics = [
    {
      title: "Total Quotes",
      value: "1,234",
      icon: FileText,
      trend: "up" as const,
      trendValue: "12%",
    },
    {
      title: "Active Users",
      value: "573",
      icon: Users,
      trend: "down" as const,
      trendValue: "3.2%",
    },
    {
      title: "Revenue",
      value: "$45,231.89",
      icon: DollarSign,
      trend: "up" as const,
      trendValue: "20.1%",
    },
    {
      title: "Orders",
      value: "89",
      icon: ShoppingCart,
      trend: "up" as const,
      trendValue: "5.0%",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <StatCard
          key={index}
          title={metric.title}
          value={metric.value}
          icon={metric.icon}
          trend={metric.trend}
          trendValue={metric.trendValue}
          isLoading={isLoading}
        />
      ))}
    </div>
  )
}
