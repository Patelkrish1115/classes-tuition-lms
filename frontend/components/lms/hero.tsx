import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Play, Users, BookOpen, Award, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const stats = [
  { icon: Users, value: "12,000+", label: "Active Students" },
  { icon: BookOpen, value: "500+", label: "Courses Available" },
  { icon: Award, value: "98%", label: "Pass Rate" },
  { icon: Star, value: "4.9/5", label: "Student Rating" },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="space-y-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-sm font-semibold text-primary bg-primary/10 border-primary/20 rounded-full"
            >
              #1 Tuition Learning Platform
            </Badge>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight text-balance">
                Learn Without{" "}
                <span className="text-primary">Limits.</span>
                <br />
                Grow Beyond{" "}
                <span className="relative inline-block">
                  <span className="text-accent">Boundaries.</span>
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Join thousands of students mastering subjects with expert teachers, live classes,
                interactive video lessons, and personalised progress tracking — all in one platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="font-bold text-base shadow-md px-6">
                <Link href="/signup">
                  Start Learning Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="font-bold text-base px-6">
                <Link href="#courses">
                  <Play className="mr-2 w-4 h-4 fill-primary text-primary" />
                  Watch Demo
                </Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {["bg-primary", "bg-accent", "bg-chart-3", "bg-chart-4"].map((color, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full border-2 border-background ${color} flex items-center justify-center`}
                  >
                    <span className="text-xs font-bold text-white">{String.fromCharCode(65 + i)}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">2,400+</span> students joined this month
              </p>
            </div>
          </div>

          {/* Right: Hero image */}
          <div className="relative lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border aspect-[4/3]">
              <Image
                src="/images/hero-students.jpg"
                alt="Students learning on EduFlow platform"
                fill
                className="object-cover"
                priority
              />
              {/* Floating card: live class */}
              <div className="absolute top-4 left-4 bg-background/95 backdrop-blur rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-semibold text-foreground">Live Class Now</span>
              </div>
              {/* Floating card: progress */}
              <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur rounded-xl px-4 py-3 shadow-lg">
                <p className="text-xs text-muted-foreground font-medium mb-1">Your Progress</p>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-primary rounded-full" />
                  </div>
                  <span className="text-sm font-bold text-foreground">75%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 shadow-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
