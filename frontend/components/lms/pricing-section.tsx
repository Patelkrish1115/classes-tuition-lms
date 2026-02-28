"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    description: "Perfect for getting started and exploring the platform.",
    features: [
      "Access to 3 free courses",
      "Community Q&A forum",
      "Basic progress tracking",
      "Mobile app access",
      "Email support",
    ],
    missing: ["Live class access", "Certificates", "All course materials", "Priority support"],
    cta: "Start Free",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 29, annual: 23 },
    description: "Ideal for serious students who want to achieve excellent results.",
    features: [
      "Access to all 500+ courses",
      "10 live class sessions/month",
      "Advanced progress analytics",
      "Course certificates",
      "Assignment feedback",
      "Priority email support",
      "Mobile app access",
    ],
    missing: ["Unlimited live classes", "1-on-1 tutoring sessions"],
    cta: "Start Pro",
    variant: "default" as const,
    popular: true,
  },
  {
    name: "Premium",
    price: { monthly: 59, annual: 47 },
    description: "For students who want the complete, personalised learning experience.",
    features: [
      "Everything in Pro",
      "Unlimited live classes",
      "4 x 1-on-1 tutoring sessions/month",
      "Personalised study plan",
      "Parent progress reports",
      "Exam preparation tools",
      "Dedicated account manager",
      "Priority 24/7 support",
    ],
    missing: [],
    cta: "Start Premium",
    variant: "outline" as const,
    popular: false,
  },
]

export function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Pricing</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Choose a plan that works for you. Upgrade or cancel anytime — no hidden fees.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={cn("text-sm font-semibold", !annual ? "text-foreground" : "text-muted-foreground")}>
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={cn(
              "relative w-12 h-6 rounded-full transition-colors duration-200",
              annual ? "bg-primary" : "bg-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform duration-200",
                annual ? "translate-x-6" : "translate-x-0"
              )}
            />
          </button>
          <span className={cn("text-sm font-semibold flex items-center gap-1.5", annual ? "text-foreground" : "text-muted-foreground")}>
            Annual
            <span className="bg-accent/15 text-accent text-xs font-bold px-2 py-0.5 rounded-full">Save 20%</span>
          </span>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative bg-card border rounded-2xl p-7 flex flex-col",
                plan.popular
                  ? "border-primary shadow-xl ring-2 ring-primary/20 scale-[1.02]"
                  : "border-border shadow-sm"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                  <Zap className="w-3.5 h-3.5 fill-primary-foreground" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-extrabold text-xl text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-foreground">
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-muted-foreground mb-1.5 text-sm">/month</span>
                  )}
                </div>
                {annual && plan.price.monthly > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">Billed annually</p>
                )}
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                asChild
                className="w-full font-bold"
                size="lg"
              >
                <Link href="/signup">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          All plans include a <span className="font-semibold text-foreground">14-day free trial</span>. No credit card required.
        </p>
      </div>
    </section>
  )
}
