import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FileText,
  Clock,
  TrendingUp,
  FolderOpen,
  Plus,
  Calculator,
  Users,
  Settings,
  ArrowRight,
} from "lucide-react";

export default function DashboardPage() {
  // Placeholder data for recent quotes
  const recentQuotes = [
    {
      id: "QT-2024-001",
      client: "Acme Corporation",
      project: "Office Renovation",
      amount: "₹5,67,890",
      status: "pending",
      date: "2024-10-14",
    },
    {
      id: "QT-2024-002",
      client: "Tech Solutions Ltd",
      project: "Warehouse Construction",
      amount: "₹12,45,000",
      status: "approved",
      date: "2024-10-13",
    },
    {
      id: "QT-2024-003",
      client: "Green Energy Inc",
      project: "Solar Panel Installation",
      amount: "₹8,90,500",
      status: "pending",
      date: "2024-10-12",
    },
    {
      id: "QT-2024-004",
      client: "Urban Developers",
      project: "Residential Complex",
      amount: "₹25,00,000",
      status: "draft",
      date: "2024-10-11",
    },
    {
      id: "QT-2024-005",
      client: "Retail Stores Co",
      project: "Store Fit-out",
      amount: "₹3,45,600",
      status: "approved",
      date: "2024-10-10",
    },
  ];

  // Quick actions data
  const quickActions = [
    {
      title: "Create Quote",
      description: "Generate a new quotation for a client",
      icon: FileText,
      href: "/quotes/new",
      color: "bg-blue-500",
    },
    {
      title: "New Estimation",
      description: "Start a new project estimation",
      icon: Calculator,
      href: "/estimations/new",
      color: "bg-green-500",
    },
    {
      title: "Manage Clients",
      description: "View and manage client information",
      icon: Users,
      href: "/masters/clients",
      color: "bg-purple-500",
    },
    {
      title: "System Settings",
      description: "Configure system preferences",
      icon: Settings,
      href: "/settings",
      color: "bg-orange-500",
    },
  ];

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default";
      case "pending":
        return "secondary";
      case "draft":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your business metrics."
      />

      {/* Statistics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Quotes"
          value="1,234"
          icon={FileText}
          trend="up"
          trendValue="+12%"
        />
        <StatCard
          title="Pending Estimations"
          value="45"
          icon={Clock}
          trend="up"
          trendValue="+8%"
        />
        <StatCard
          title="Monthly Revenue"
          value="₹12,34,567"
          icon={TrendingUp}
          trend="up"
          trendValue="+15%"
        />
        <StatCard
          title="Active Projects"
          value="23"
          icon={FolderOpen}
          trend="down"
          trendValue="-5%"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Quotes Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Quotes</CardTitle>
                <CardDescription>
                  Latest quotations submitted to clients
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Quote ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentQuotes.map((quote) => (
                  <TableRow key={quote.id}>
                    <TableCell className="font-medium">{quote.id}</TableCell>
                    <TableCell>{quote.client}</TableCell>
                    <TableCell>{quote.project}</TableCell>
                    <TableCell>{quote.amount}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(quote.status)}>
                        {quote.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(quote.date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Frequently used actions for quick access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((action) => (
                <button
                  key={action.title}
                  className="group relative flex flex-col items-start gap-2 rounded-lg border p-4 text-left transition-all hover:border-primary hover:bg-accent"
                >
                  <div className={`rounded-md ${action.color} p-2 text-white`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-semibold leading-none">{action.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="absolute right-4 top-4 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
