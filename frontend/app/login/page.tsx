"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GraduationCap, Eye, EyeOff, ArrowRight, BookOpen, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

const demoAccounts = [
  { role: "Student", email: "student@eduflow.com", password: "student123", href: "/student", color: "bg-primary/10 text-primary border-primary/20", icon: BookOpen },
  { role: "Teacher", email: "teacher@eduflow.com", password: "teacher123", href: "/teacher", color: "bg-accent/15 text-accent-foreground border-accent/20", icon: Users },
  { role: "Admin", email: "admin@eduflow.com", password: "admin123", href: "/admin", color: "bg-chart-5/10 text-chart-5 border-chart-5/20", icon: Award },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    await new Promise((r) => setTimeout(r, 800))

    const match = demoAccounts.find(
      (a) => a.email === email && a.password === password
    )

    if (match) {
      router.push(match.href)
    } else {
      setError("Invalid email or password. Try a demo account below.")
      setLoading(false)
    }
  }

  const handleDemoLogin = (account: typeof demoAccounts[0]) => {
    setEmail(account.email)
    setPassword(account.password)
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-2xl text-sidebar-foreground tracking-tight">
            Edu<span className="text-sidebar-primary">Flow</span>
          </span>
        </Link>

        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-4xl font-extrabold text-sidebar-foreground leading-tight text-balance">
              Welcome back to your learning journey.
            </h2>
            <p className="text-sidebar-foreground/60 leading-relaxed max-w-md">
              Access your courses, assignments, live classes, and progress reports — all in one place.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Active Students", value: "12,000+" },
              { label: "Expert Teachers", value: "150+" },
              { label: "Courses", value: "500+" },
              { label: "Pass Rate", value: "98%" },
            ].map((s) => (
              <div key={s.label} className="bg-sidebar-accent border border-sidebar-border rounded-xl p-4">
                <p className="text-xl font-extrabold text-sidebar-foreground">{s.value}</p>
                <p className="text-xs text-sidebar-foreground/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-sidebar-foreground/40">
          © {new Date().getFullYear()} EduFlow. All rights reserved.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-xl text-foreground tracking-tight">
              Edu<span className="text-primary">Flow</span>
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Sign in to your account</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              {"Don't have an account? "}
              <Link href="/signup" className="text-primary font-semibold hover:underline">
                Sign up free
              </Link>
            </p>
          </div>

          {/* Demo accounts */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Demo Accounts</p>
            <div className="grid grid-cols-3 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => handleDemoLogin(acc)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-bold transition-all hover:scale-105 ${acc.color}`}
                >
                  <acc.icon className="w-4 h-4" />
                  {acc.role}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">or sign in with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-foreground" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-xs text-primary font-semibold hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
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
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-border accent-primary"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" className="w-full font-bold text-base" size="lg" disabled={loading}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </form>

          <p className="text-xs text-center text-muted-foreground">
            By signing in, you agree to our{" "}
            <a href="#" className="text-primary hover:underline font-medium">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline font-medium">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
