import {
  Video,
  Users,
  CalendarCheck,
  BarChart3,
  BadgeCheck,
  MessageSquare,
  Zap,
  Shield,
} from "lucide-react"

const features = [
  {
    icon: Video,
    title: "Live & Recorded Classes",
    description:
      "Join interactive live sessions or watch high-quality recorded lessons at your own pace, anytime, anywhere.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "Expert Teachers",
    description:
      "Learn from experienced, vetted educators who specialise in their subjects and are dedicated to your success.",
    color: "bg-accent/15 text-accent",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Schedule",
    description:
      "Plan your study timetable around your life. Set reminders, book sessions, and learn on your terms.",
    color: "bg-chart-3/15 text-chart-3",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Detailed analytics and progress reports help you understand your strengths and focus where it matters most.",
    color: "bg-chart-4/15 text-chart-4",
  },
  {
    icon: BadgeCheck,
    title: "Certificates & Badges",
    description:
      "Earn recognised certificates upon course completion and collect achievement badges as you advance.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageSquare,
    title: "Q&A Community",
    description:
      "Ask questions, share knowledge, and collaborate with fellow students and teachers in subject forums.",
    color: "bg-accent/15 text-accent",
  },
  {
    icon: Zap,
    title: "Smart Assignments",
    description:
      "AI-assisted assignments with automated grading, instant feedback, and personalised recommendations.",
    color: "bg-chart-5/15 text-chart-5",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description:
      "Your data and privacy are protected with enterprise-grade security, SSL encryption, and regular audits.",
    color: "bg-chart-3/15 text-chart-3",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Why Choose EduFlow</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight text-balance">
            Everything You Need to Excel
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            A complete learning ecosystem built for students, teachers, and parents to achieve outstanding results.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}
              >
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
