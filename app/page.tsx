import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Calculator,
  Database,
  FileText,
  TrendingUp,
  CheckCircle,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 sm:py-32">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Zap className="w-4 h-4" />
            <span>Advanced Cost Estimation Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Precision Cost Estimation for{" "}
            <span className="text-primary">Aluminum Casting</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
            Transform your quoting process with intelligent automation. From raw
            material costing to final PDF quotes, manage your entire estimation
            workflow in one powerful platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button size="lg" asChild className="text-base h-12 px-8">
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-base h-12 px-8"
            >
              <Link href="#features">Learn More</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 w-full max-w-3xl">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Faster Quotes</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Parameters</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Powerful Features for Modern Manufacturing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create accurate, professional cost estimates
            for aluminum casting projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <Calculator className="w-12 h-12 text-primary mb-4" />
              <CardTitle className="text-xl">
                Automated Cost Estimation
              </CardTitle>
              <CardDescription className="text-base">
                Intelligent algorithms calculate material, conversion, machining,
                and surface treatment costs with volume-based pricing tiers
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <Database className="w-12 h-12 text-primary mb-4" />
              <CardTitle className="text-xl">Master Data Management</CardTitle>
              <CardDescription className="text-base">
                Centralized management of material rates, machine hourly rates,
                labor costs, and overhead factors with real-time updates
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <FileText className="w-12 h-12 text-primary mb-4" />
              <CardTitle className="text-xl">PDF Quote Generation</CardTitle>
              <CardDescription className="text-base">
                Professional, branded quotation documents with detailed cost
                breakdowns, terms, and volume pricing schedules
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <TrendingUp className="w-12 h-12 text-primary mb-4" />
              <CardTitle className="text-xl">Volume-Based Pricing</CardTitle>
              <CardDescription className="text-base">
                Dynamic pricing adjustments based on annual tonnage with
                automatic tier calculations for optimal margins
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Why Choose Our Platform?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built specifically for aluminum casting manufacturers with
              precision and efficiency in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Comprehensive Costing
                </h3>
                <p className="text-muted-foreground">
                  Cover every aspect from raw materials, melting loss,
                  conversion, heat treatment, machining, to final packaging
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Compliance Ready
                </h3>
                <p className="text-muted-foreground">
                  Built-in support for ISO 8062, EN 1706, ASTM B26, and
                  customer-specific standards
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Real-Time Analytics
                </h3>
                <p className="text-muted-foreground">
                  Track quote performance, cost variance analysis, and volume
                  sensitivity with detailed reporting
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Lightning Fast
                </h3>
                <p className="text-muted-foreground">
                  Generate complete quotes in minutes instead of hours with
                  automated calculations and templates
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Database className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Centralized Data
                </h3>
                <p className="text-muted-foreground">
                  Single source of truth for all rates, parameters, and
                  historical quotes with audit trails
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Smart Pricing
                </h3>
                <p className="text-muted-foreground">
                  Automatic volume-based adjustments and what-if scenario
                  analysis for optimal pricing strategies
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Simple, Streamlined Workflow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From input to final quote in four easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>
                2D drawings, customer specs, and email snapshots with auto-extraction
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <CardTitle>Configure Parameters</CardTitle>
              <CardDescription>
                Select materials, processes, volumes, and quality requirements
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <CardTitle>Review Calculations</CardTitle>
              <CardDescription>
                Automated cost breakdown with transparency and what-if analysis
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <CardTitle>Generate Quote</CardTitle>
              <CardDescription>
                Professional PDF with detailed breakdown and volume pricing
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Transform Your Quoting Process?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Join leading aluminum casting manufacturers who trust our platform
            for accurate, fast, and professional cost estimation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="text-base h-12 px-8"
            >
              <Link href="/dashboard">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            2025 IntiCore. Advanced Estimation Platform for Aluminum Casting.
          </div>
          <div className="flex gap-6">
            <Link
              href="/dashboard"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Documentation
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
