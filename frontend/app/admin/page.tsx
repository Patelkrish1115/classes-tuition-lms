"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { AnnouncementPanel } from "@/components/lms/announcement-panel"
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronUp,
  ChevronDown,
  MoreHorizontal,
  Plus,
  Download,
  ArrowRight,
  Megaphone,
  UserPlus,
  Activity,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const recentUsers = [
  { name: "Amara Osei", email: "amara@mail.com", role: "Student", joined: "Feb 28, 2026", status: "Active", initials: "AO", color: "bg-primary" },
  { name: "Dr. Sarah Chen", email: "s.chen@mail.com", role: "Teacher", joined: "Feb 27, 2026", status: "Active", initials: "SC", color: "bg-accent" },
  { name: "Liam Foster", email: "liam@mail.com", role: "Student", joined: "Feb 26, 2026", status: "Active", initials: "LF", color: "bg-chart-3" },
  { name: "Prof. James Okafor", email: "j.okafor@mail.com", role: "Teacher", joined: "Feb 25, 2026", status: "Pending", initials: "JO", color: "bg-chart-4" },
  { name: "Sofia Reyes", email: "sofia@mail.com", role: "Student", joined: "Feb 24, 2026", status: "Active", initials: "SR", color: "bg-chart-5" },
]

const recentPayments = [
  { user: "Amara Osei", initials: "AO", color: "bg-primary", plan: "Premium Plan", amount: 59, date: "Feb 28, 2026", status: "Paid" },
  { user: "Liam Foster", initials: "LF", color: "bg-chart-3", plan: "Pro Plan", amount: 29, date: "Feb 27, 2026", status: "Paid" },
  { user: "Sofia Reyes", initials: "SR", color: "bg-chart-5", plan: "Premium Plan", amount: 59, date: "Feb 26, 2026", status: "Paid" },
  { user: "James Whitmore", initials: "JW", color: "bg-chart-4", plan: "Pro Plan", amount: 29, date: "Feb 25, 2026", status: "Failed" },
  { user: "Priya Nair", initials: "PN", color: "bg-primary", plan: "Pro Plan", amount: 29, date: "Feb 24, 2026", status: "Pending" },
]

const flaggedContent = [
  { type: "Inappropriate Comment", course: "Advanced Mathematics", reportedBy: "3 students", severity: "high", time: "1 hr ago" },
  { type: "Suspected Plagiarism", course: "English Literature", reportedBy: "Teacher", severity: "medium", time: "3 hrs ago" },
  { type: "Spam in Q&A Forum", course: "Physics Mastery", reportedBy: "2 students", severity: "low", time: "Yesterday" },
]

const courseStats = [
  { title: "Advanced Mathematics", enrolled: 124, completion: 68, revenue: 5890, rating: 4.9 },
  { title: "Biology & Chemistry", enrolled: 89, completion: 52, revenue: 4270, rating: 4.8 },
  { title: "English Literature", enrolled: 156, completion: 81, revenue: 5460, rating: 4.9 },
  { title: "Physics Mastery", enrolled: 67, completion: 44, revenue: 3220, rating: 4.7 },
  { title: "Computer Science", enrolled: 43, completion: 29, revenue: 2580, rating: 4.6 },
]

const monthlyRevenue = [
  { month: "Sep", value: 18400 },
  { month: "Oct", value: 22100 },
  { month: "Nov", value: 19800 },
  { month: "Dec", value: 25600 },
  { month: "Jan", value: 28900 },
  { month: "Feb", value: 31200 },
]

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value))

export default function AdminDashboard() {
  const [userFilter, setUserFilter] = useState<"all" | "students" | "teachers">("all")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar role="admin" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardTopbar userName="Admin" userRole="admin" userInitials="AD" />

        <main className="flex-1 overflow-y-auto p-5 lg:p-7">
          <div className="max-w-7xl mx-auto space-y-7">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground mt-1">Platform overview for EduFlow — Feb 28, 2026</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="font-semibold gap-1.5">
                  <Download className="w-4 h-4" /> Export Report
                </Button>
                <Button size="sm" className="font-semibold gap-1.5">
                  <Megaphone className="w-4 h-4" /> Broadcast
                </Button>
              </div>
            </div>

            {/* KPI stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Users,
                  label: "Total Users",
                  value: "12,847",
                  change: "+340 this month",
                  up: true,
                  color: "text-primary bg-primary/10",
                },
                {
                  icon: DollarSign,
                  label: "Monthly Revenue",
                  value: "$31,200",
                  change: "+8.2% vs last month",
                  up: true,
                  color: "text-chart-3 bg-chart-3/10",
                },
                {
                  icon: BookOpen,
                  label: "Active Courses",
                  value: "24",
                  change: "3 pending review",
                  up: null,
                  color: "text-accent bg-accent/10",
                },
                {
                  icon: Activity,
                  label: "Avg. Completion",
                  value: "67%",
                  change: "+3% this month",
                  up: true,
                  color: "text-chart-5 bg-chart-5/10",
                },
              ].map((stat) => (
                <div key={stat.label} className="bg-card border border-border rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    {stat.up !== null && (
                      <span className={cn(
                        "text-xs font-bold flex items-center gap-0.5",
                        stat.up ? "text-chart-3" : "text-destructive"
                      )}>
                        {stat.up ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        {stat.change.split(" ")[0]}
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-extrabold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-7">
              <div className="lg:col-span-2 space-y-7">

                {/* Revenue chart */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-extrabold text-foreground">Revenue Overview</h2>
                      <p className="text-xs text-muted-foreground mt-0.5">Monthly subscription revenue (last 6 months)</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-chart-3/10 text-chart-3 text-xs font-bold px-3 py-1.5 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>+8.2% MoM</span>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2 h-36">
                    {monthlyRevenue.map((m, i) => (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-1.5">
                        <span className="text-[10px] font-bold text-muted-foreground">
                          ${(m.value / 1000).toFixed(1)}k
                        </span>
                        <div
                          className={cn(
                            "w-full rounded-t-lg transition-all",
                            i === monthlyRevenue.length - 1 ? "bg-primary" : "bg-primary/25"
                          )}
                          style={{ height: `${(m.value / maxRevenue) * 100}%` }}
                        />
                        <span className="text-[10px] text-muted-foreground">{m.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tabs: Users / Payments */}
                <Tabs defaultValue="users" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <TabsList className="bg-secondary rounded-xl p-1 h-auto">
                      <TabsTrigger value="users" className="rounded-lg text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        Recent Users
                      </TabsTrigger>
                      <TabsTrigger value="payments" className="rounded-lg text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        Payments
                      </TabsTrigger>
                      <TabsTrigger value="courses" className="rounded-lg text-sm font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        Courses
                      </TabsTrigger>
                    </TabsList>
                    <Button variant="ghost" size="sm" className="text-primary font-semibold gap-1 text-xs">
                      View all <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>

                  {/* Users Table */}
                  <TabsContent value="users" className="mt-0">
                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
                        {(["all", "students", "teachers"] as const).map((f) => (
                          <button
                            key={f}
                            onClick={() => setUserFilter(f)}
                            className={cn(
                              "text-xs font-bold px-3 py-1.5 rounded-full transition-all capitalize",
                              userFilter === f
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      <div className="divide-y divide-border">
                        {recentUsers
                          .filter((u) =>
                            userFilter === "all"
                              ? true
                              : userFilter === "students"
                              ? u.role === "Student"
                              : u.role === "Teacher"
                          )
                          .map((user) => (
                            <div key={user.email} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors">
                              <div className={`w-9 h-9 rounded-full ${user.color} flex items-center justify-center flex-shrink-0`}>
                                <span className="text-xs font-bold text-white">{user.initials}</span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-foreground text-sm truncate">{user.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                              </div>
                              <div className="hidden sm:flex items-center gap-3">
                                <span className={cn(
                                  "text-xs font-bold px-2.5 py-1 rounded-full",
                                  user.role === "Teacher"
                                    ? "bg-accent/15 text-accent-foreground"
                                    : "bg-primary/10 text-primary"
                                )}>
                                  {user.role}
                                </span>
                                <span className={cn(
                                  "text-xs font-bold px-2.5 py-1 rounded-full",
                                  user.status === "Active"
                                    ? "bg-chart-3/10 text-chart-3"
                                    : "bg-secondary text-muted-foreground"
                                )}>
                                  {user.status}
                                </span>
                              </div>
                              <span className="hidden lg:block text-xs text-muted-foreground">{user.joined}</span>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
                                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                  </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-40 rounded-xl">
                                  <DropdownMenuItem className="rounded-lg cursor-pointer">View Profile</DropdownMenuItem>
                                  <DropdownMenuItem className="rounded-lg cursor-pointer">Edit</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="rounded-lg cursor-pointer text-destructive focus:text-destructive">
                                    Suspend
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Payments Table */}
                  <TabsContent value="payments" className="mt-0">
                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                      <div className="divide-y divide-border">
                        {recentPayments.map((payment, i) => (
                          <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors">
                            <div className={`w-9 h-9 rounded-full ${payment.color} flex items-center justify-center flex-shrink-0`}>
                              <span className="text-xs font-bold text-white">{payment.initials}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground text-sm truncate">{payment.user}</p>
                              <p className="text-xs text-muted-foreground">{payment.plan}</p>
                            </div>
                            <span className="font-extrabold text-foreground">${payment.amount}</span>
                            <span className={cn(
                              "text-xs font-bold px-2.5 py-1 rounded-full",
                              payment.status === "Paid"
                                ? "bg-chart-3/10 text-chart-3"
                                : payment.status === "Failed"
                                ? "bg-destructive/10 text-destructive"
                                : "bg-accent/10 text-accent-foreground"
                            )}>
                              {payment.status}
                            </span>
                            <span className="hidden sm:block text-xs text-muted-foreground">{payment.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Courses Table */}
                  <TabsContent value="courses" className="mt-0">
                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                      <div className="divide-y divide-border">
                        {courseStats.map((course) => (
                          <div key={course.title} className="px-4 py-3 hover:bg-secondary/30 transition-colors">
                            <div className="flex items-center justify-between gap-3 mb-1.5">
                              <p className="font-semibold text-foreground text-sm truncate flex-1">{course.title}</p>
                              <div className="flex items-center gap-3 flex-shrink-0 text-xs text-muted-foreground">
                                <span className="hidden sm:flex items-center gap-1">
                                  <Users className="w-3 h-3" /> {course.enrolled}
                                </span>
                                <span className="font-bold text-foreground">${course.revenue.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Progress value={course.completion} className="flex-1 h-1.5" />
                              <span className="text-[10px] text-muted-foreground w-8 text-right">{course.completion}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right column */}
              <div className="space-y-7">

                {/* Quick actions */}
                <div>
                  <h2 className="text-lg font-extrabold text-foreground mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: UserPlus, label: "Add User", color: "bg-primary/10 text-primary hover:bg-primary/20" },
                      { icon: BookOpen, label: "Add Course", color: "bg-accent/10 text-accent hover:bg-accent/20" },
                      { icon: Megaphone, label: "Announce", color: "bg-chart-3/10 text-chart-3 hover:bg-chart-3/20" },
                      { icon: Download, label: "Export", color: "bg-secondary text-muted-foreground hover:bg-border" },
                    ].map((action) => (
                      <button
                        key={action.label}
                        className={cn(
                          "flex flex-col items-center gap-2 p-4 rounded-xl border border-border transition-colors font-semibold text-sm",
                          action.color
                        )}
                      >
                        <action.icon className="w-5 h-5" />
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Moderation */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Moderation Queue</h2>
                    <span className="bg-destructive/10 text-destructive text-xs font-bold px-2.5 py-1 rounded-full">
                      {flaggedContent.length} flagged
                    </span>
                  </div>
                  <div className="space-y-3">
                    {flaggedContent.map((item, i) => (
                      <div key={i} className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow">
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                            item.severity === "high"
                              ? "bg-destructive/10 text-destructive"
                              : item.severity === "medium"
                              ? "bg-accent/10 text-accent"
                              : "bg-secondary text-muted-foreground"
                          )}>
                            <AlertTriangle className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-foreground text-xs">{item.type}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{item.course}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">
                              Reported by {item.reportedBy} · {item.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <button className="flex-1 flex items-center justify-center gap-1 text-xs font-bold text-chart-3 bg-chart-3/10 hover:bg-chart-3/20 px-3 py-1.5 rounded-lg transition-colors">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-1 text-xs font-bold text-destructive bg-destructive/10 hover:bg-destructive/20 px-3 py-1.5 rounded-lg transition-colors">
                            <XCircle className="w-3.5 h-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Announcements */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Announcements</h2>
                    <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                      <Plus className="w-3 h-3" /> New
                    </button>
                  </div>
                  <AnnouncementPanel limit={2} />
                </div>

                {/* Platform health */}
                <div>
                  <h2 className="text-lg font-extrabold text-foreground mb-4">Platform Health</h2>
                  <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
                    {[
                      { label: "Server Uptime", value: 99.8, icon: ShieldCheck, iconColor: "text-chart-3" },
                      { label: "Storage Used", value: 64, icon: Activity, iconColor: "text-primary" },
                      { label: "CDN Performance", value: 92, icon: TrendingUp, iconColor: "text-accent" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <item.icon className={cn("w-4 h-4 flex-shrink-0", item.iconColor)} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-foreground">{item.label}</span>
                            <span className="text-xs font-bold text-foreground">{item.value}%</span>
                          </div>
                          <Progress value={item.value} className="h-1.5" />
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 pt-1">
                      <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
                      <span className="text-xs text-muted-foreground">All systems operational</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
