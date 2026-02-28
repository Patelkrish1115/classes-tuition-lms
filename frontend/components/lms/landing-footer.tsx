import Link from "next/link"
import { GraduationCap, Twitter, Facebook, Instagram, Youtube, Mail } from "lucide-react"

const footerLinks = {
  Platform: [
    { label: "Courses", href: "#courses" },
    { label: "Live Classes", href: "#" },
    { label: "Assignments", href: "#" },
    { label: "Progress Reports", href: "#" },
    { label: "Certificates", href: "#" },
  ],
  "For Students": [
    { label: "Student Dashboard", href: "/student" },
    { label: "Browse Courses", href: "#courses" },
    { label: "Schedule", href: "#" },
    { label: "Study Groups", href: "#" },
    { label: "Exam Prep", href: "#" },
  ],
  "For Teachers": [
    { label: "Teacher Dashboard", href: "/teacher" },
    { label: "Create Classes", href: "#" },
    { label: "Manage Students", href: "#" },
    { label: "Grade Assignments", href: "#" },
    { label: "Teacher Resources", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
}

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function LandingFooter() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      {/* Newsletter banner */}
      <div className="border-b border-sidebar-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-sidebar-foreground">Stay up to date</h3>
              <p className="text-sm text-sidebar-foreground/60 mt-1">
                Get the latest course updates, study tips, and platform news.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 bg-sidebar-accent border border-sidebar-border rounded-lg px-4 py-2.5 flex-1 md:w-72">
                <Mail className="w-4 h-4 text-sidebar-foreground/50 flex-shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-sm text-sidebar-foreground placeholder:text-sidebar-foreground/40 outline-none flex-1"
                />
              </div>
              <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-extrabold text-xl text-sidebar-foreground tracking-tight">
                Edu<span className="text-primary">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-sidebar-foreground/60 leading-relaxed mb-5">
              Empowering the next generation of learners with world-class online education.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-sidebar-accent border border-sidebar-border flex items-center justify-center hover:bg-sidebar-primary/20 hover:border-sidebar-primary transition-colors"
                >
                  <s.icon className="w-4 h-4 text-sidebar-foreground/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-sidebar-foreground text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-sidebar-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-sidebar-foreground/50">
            © {new Date().getFullYear()} EduFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors">Privacy</Link>
            <Link href="#" className="text-xs text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors">Terms</Link>
            <Link href="#" className="text-xs text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
