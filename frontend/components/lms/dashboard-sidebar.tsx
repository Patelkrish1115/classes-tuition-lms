"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Calendar,
  ClipboardList,
  BarChart3,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Users,
  Video,
  DollarSign,
  ShieldCheck,
  FileText,
  PlusCircle,
  Award,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Role = "student" | "teacher" | "admin"

interface NavItem {
  icon: React.ElementType
  label: string
  href: string
  badge?: string | number
}

const navItems: Record<Role, NavItem[]> = {
  student: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/student" },
    { icon: BookOpen, label: "My Courses", href: "/student/courses", badge: 6 },
    { icon: Video, label: "Live Classes", href: "/student/live" },
    { icon: ClipboardList, label: "Assignments", href: "/student/assignments", badge: 3 },
    { icon: Calendar, label: "Schedule", href: "/student/schedule" },
    { icon: BarChart3, label: "My Progress", href: "/student/progress" },
    { icon: DollarSign, label: "Payment History", href: "/student/payments" },
    { icon: MessageSquare, label: "Messages", href: "/student/messages", badge: 2 },
    { icon: Bell, label: "Announcements", href: "/student/announcements", badge: 5 },
    { icon: Settings, label: "Profile & Settings", href: "/student/profile" },
  ],
  teacher: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/teacher" },
    { icon: Video, label: "My Classes", href: "/teacher", badge: 4 },
    { icon: Users, label: "Students", href: "/teacher" },
    { icon: ClipboardList, label: "Assignments", href: "/teacher", badge: 12 },
    { icon: FileText, label: "Grade Book", href: "/teacher" },
    { icon: Calendar, label: "Schedule", href: "/teacher" },
    { icon: BookOpen, label: "Resources", href: "/teacher" },
    { icon: PlusCircle, label: "Create Content", href: "/teacher" },
    { icon: Bell, label: "Announcements", href: "/teacher" },
    { icon: MessageSquare, label: "Messages", href: "/teacher", badge: 7 },
    { icon: Settings, label: "Settings", href: "/teacher" },
  ],
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: Users, label: "All Users", href: "/admin" },
    { icon: BookOpen, label: "Courses", href: "/admin" },
    { icon: DollarSign, label: "Payments", href: "/admin" },
    { icon: BarChart3, label: "Analytics", href: "/admin" },
    { icon: Bell, label: "Announcements", href: "/admin" },
    { icon: ShieldCheck, label: "Moderation", href: "/admin" },
    { icon: FileText, label: "Reports", href: "/admin" },
    { icon: Settings, label: "System Settings", href: "/admin" },
  ],
}

const roleLabels: Record<Role, string> = {
  student: "Student Portal",
  teacher: "Teacher Portal",
  admin: "Admin Portal",
}

const roleColors: Record<Role, string> = {
  student: "bg-primary/20 text-primary",
  teacher: "bg-accent/20 text-accent-foreground",
  admin: "bg-chart-5/20 text-chart-5",
}

interface DashboardSidebarProps {
  role: Role
}

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const items = navItems[role]

  return (
    <aside
      className={cn(
        "relative flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 h-screen sticky top-0 overflow-hidden",
        collapsed ? "w-[70px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-sidebar-border", collapsed && "justify-center px-2")}>
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div>
            <span className="font-extrabold text-sidebar-foreground tracking-tight">
              Edu<span className="text-sidebar-primary">Flow</span>
            </span>
            <p className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5 w-fit", roleColors[role])}>
              {roleLabels[role]}
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative",
                isActive
                  ? "bg-sidebar-accent text-sidebar-foreground"
                  : "text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                collapsed && "justify-center px-2"
              )}
            >
              <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-sidebar-primary" : "")} />
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="bg-primary text-primary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {/* Active indicator */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-primary rounded-r-full" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom: User + Logout */}
      <div className="border-t border-sidebar-border p-3 space-y-1">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-sidebar-accent border border-sidebar-border rounded-full flex items-center justify-center hover:bg-sidebar-primary/30 transition-colors z-10"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-sidebar-foreground" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-sidebar-foreground" />
        )}
      </button>
    </aside>
  )
}
