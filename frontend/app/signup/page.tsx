"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  GraduationCap,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const roles = [
  {
    value: "student",
    label: "Student",
    icon: BookOpen,
    description: "I want to learn and take courses",
    color: "border-primary/30 bg-primary/5",
    activeColor: "border-primary bg-primary/10 ring-2 ring-primary/20",
    iconColor: "text-primary bg-primary/10",
    href: "/student",
  },
  {
    value: "teacher",
    label: "Teacher",
    icon: Users,
    description: "I want to teach and create classes",
    color: "border-accent/30 bg-accent/5",
    activeColor: "border-accent bg-accent/10 ring-2 ring-accent/20",
    iconColor: "text-accent-foreground bg-accent/15",
    href: "/teacher",
  },
  {
    value: "admin",
    label: "Admin",
    icon: Award,
    description: "I want to manage the platform",
    color: "border-chart-5/30 bg-chart-5/5",
    activeColor: "border-chart-5 bg-chart-5/10 ring-2 ring-chart-5/20",
    iconColor: "text-chart-5 bg-chart-5/10",
    href: "/admin",
  },
]

const perks = [
  "14-day free trial — no credit card required",
  "Access to 3 free courses immediately",
  "Join 12,000+ active students",
  "Cancel or upgrade anytime",
]

export default function SignupPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedRole, setSelectedRole] = useState<string>("student")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)

  const selectedRoleData = roles.find((r) => r.value === selectedRole)!

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    router.push(selectedRoleData.href)
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-2xl text-sidebar-foreground tracking-tight">
            Edu<span className="text-sidebar-primary">Flow</span>
          </span>
        </Link>

        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-extrabold text-sidebar-foreground leading-tight text-balance">
              Start your learning journey today.
            </h2>
            <p className="text-sidebar-foreground/60 leading-relaxed max-w-md">
              Join thousands of students and teachers on EduFlow — the platform built for modern education.
            </p>
          </div>

          <div className="space-y-3">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-sidebar-foreground/80 font-medium">{perk}</span>
              </div>
            ))}
          </div>

          {/* Trusted by badge */}
          <div className="bg-sidebar-accent border border-sidebar-border rounded-2xl p-5">
            <p className="text-xs text-sidebar-foreground/50 font-semibold uppercase tracking-widest mb-3">
              Trusted By
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              {["Oxford Prep", "Cambridge Tuition", "Global Academy", "Learn Hub"].map((org) => (
                <span key={org} className="text-sm font-bold text-sidebar-foreground/70">
                  {org}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-sidebar-foreground/40">
          © {new Date().getFullYear()} EduFlow. All rights reserved.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md space-y-7 py-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-xl text-foreground tracking-tight">
              Edu<span className="text-primary">Flow</span>
            </span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-3">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                    s < step
                      ? "bg-primary text-primary-foreground"
                      : s === step
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {s < step ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                <span className={cn("text-xs font-semibold", s === step ? "text-foreground" : "text-muted-foreground")}>
                  {s === 1 ? "Your Details" : "Choose Role"}
                </span>
                {s < 2 && <div className="w-8 h-px bg-border mx-1" />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Create your account</h1>
                <p className="text-muted-foreground mt-2 text-sm">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary font-semibold hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>

              <form onSubmit={handleStep1} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-foreground" htmlFor="firstName">
                      First name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Jane"
                      required
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-foreground" htmlFor="lastName">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Smith"
                      required
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="signup-email">
                    Email address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground" htmlFor="signup-password">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      required
                      minLength={8}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {/* Password strength */}
                  {password.length > 0 && (
                    <div className="flex gap-1 mt-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-1 flex-1 rounded-full transition-colors",
                            password.length >= i * 2
                              ? i <= 1
                                ? "bg-destructive"
                                : i <= 2
                                ? "bg-accent"
                                : "bg-chart-3"
                              : "bg-border"
                          )}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full font-bold text-base" size="lg">
                  Continue
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Choose your role</h1>
                <p className="text-muted-foreground mt-2 text-sm">
                  This helps us personalise your EduFlow experience.
                </p>
              </div>

              <form onSubmit={handleStep2} className="space-y-5">
                <div className="space-y-3">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value)}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
                        selectedRole === role.value ? role.activeColor : role.color
                      )}
                    >
                      <div
                        className={cn(
                          "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0",
                          role.iconColor
                        )}
                      >
                        <role.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-foreground">{role.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{role.description}</p>
                      </div>
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
                          selectedRole === role.value
                            ? "border-primary bg-primary"
                            : "border-border"
                        )}
                      >
                        {selectedRole === role.value && (
                          <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="agree"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-border accent-primary"
                    required
                  />
                  <label htmlFor="agree" className="text-sm text-muted-foreground leading-relaxed">
                    I agree to EduFlow's{" "}
                    <a href="#" className="text-primary font-semibold hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-primary font-semibold hover:underline">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 font-semibold"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-[2] font-bold text-base"
                    size="lg"
                    disabled={loading || !agreed}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Creating account...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        Create Account
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
