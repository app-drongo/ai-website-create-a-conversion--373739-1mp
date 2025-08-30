// Features Component
// Generated: 2025-08-30T11:29:33.579Z
// Template: features-c001
// Context: SAP Integration Services
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Database, 
  Shield, 
  Workflow, 
  CloudCog, 
  BarChart3, 
  Settings,
  Zap,
  Headphones,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Database,
      title: "Data Migration & Sync",
      description: "Seamless data migration with real-time synchronization across all SAP modules and third-party systems.",
      badge: "Core Service"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security protocols with SAP-certified encryption and compliance with SOX, GDPR standards.",
      badge: "Security"
    },
    {
      icon: Workflow,
      title: "Process Automation",
      description: "Streamline business workflows with intelligent automation and custom SAP workflow development.",
      badge: "Automation"
    },
    {
      icon: CloudCog,
      title: "Cloud Integration",
      description: "Hybrid cloud solutions connecting on-premise SAP with cloud platforms like AWS, Azure, and GCP.",
      badge: "Cloud"
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Advanced SAP Analytics Cloud integration with custom dashboards and business intelligence reporting.",
      badge: "Analytics"
    },
    {
      icon: Settings,
      title: "Custom API Development",
      description: "Bespoke API solutions for SAP integration with legacy systems and modern applications.",
      badge: "Development"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "SAP system tuning and optimization for maximum performance and reduced operational costs.",
      badge: "Performance"
    },
    {
      icon: Headphones,
      title: "24/7 Expert Support",
      description: "Dedicated SAP-certified consultants providing round-the-clock enterprise support and maintenance.",
      badge: "Support"
    },
    {
      icon: Lock,
      title: "Compliance & Governance",
      description: "Ensure regulatory compliance with automated governance frameworks and audit trail management.",
      badge: "Compliance"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            SAP Integration Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete SAP Integration
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Solutions Portfolio
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive SAP integration services designed to optimize your enterprise systems, 
            enhance data flow, and accelerate digital transformation initiatives.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your SAP landscape?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Request Assessment
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Download SAP Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}