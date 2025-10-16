import * as React from "react"
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export interface StatCardProps {
  /**
   * The title/label for the statistic
   */
  title: string
  /**
   * The main value to display
   */
  value: string | number
  /**
   * Lucide icon component to display
   */
  icon: LucideIcon
  /**
   * Trend direction - "up" for positive, "down" for negative
   */
  trend?: "up" | "down"
  /**
   * The trend value to display (e.g., "12%", "+5.2%")
   */
  trendValue?: string
  /**
   * Optional description or subtitle
   */
  description?: string
  /**
   * Show loading skeleton state
   */
  isLoading?: boolean
  /**
   * Additional CSS classes for the card
   */
  className?: string
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  description,
  isLoading = false,
  className,
}: StatCardProps) {
  if (isLoading) {
    return (
      <Card className={cn("overflow-hidden", className)}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between space-x-4">
            <div className="flex-1 space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-32" />
              {description && <Skeleton className="h-3 w-full" />}
            </div>
            <Skeleton className="h-12 w-12 rounded-lg" />
          </div>
          {(trend || trendValue) && (
            <div className="mt-4">
              <Skeleton className="h-4 w-20" />
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const trendColor = trend === "up" ? "text-green-600 dark:text-green-500" : "text-red-600 dark:text-red-500"
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown

  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-md", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between space-x-4">
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>
            <div className="space-y-1">
              <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                {value}
              </p>
              {description && (
                <p className="text-xs text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
          </div>
        </div>

        {(trend || trendValue) && (
          <div className="mt-4 flex items-center space-x-2">
            {trend && (
              <div className={cn("flex items-center space-x-1", trendColor)}>
                <TrendIcon className="h-4 w-4" aria-hidden="true" />
                {trendValue && (
                  <span className="text-sm font-medium">
                    {trendValue}
                  </span>
                )}
              </div>
            )}
            {!trend && trendValue && (
              <span className="text-sm font-medium text-muted-foreground">
                {trendValue}
              </span>
            )}
            <span className="text-sm text-muted-foreground">
              from last period
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Skeleton variant for easier loading state usage
export function StatCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between space-x-4">
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
          </div>
          <Skeleton className="h-12 w-12 rounded-lg" />
        </div>
        <div className="mt-4">
          <Skeleton className="h-4 w-20" />
        </div>
      </CardContent>
    </Card>
  )
}
