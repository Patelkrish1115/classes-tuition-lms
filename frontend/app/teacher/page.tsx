"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { AnnouncementPanel } from "@/components/lms/announcement-panel"
import {
  Users,
  BookOpen,
  ClipboardList,
  TrendingUp,
  Star,
  Clock,
  ArrowRight,
  Plus,
  CheckCircle2,
  AlertCircle,
  Video,
  Eye,
  MoreHorizontal,
  ChevronUp,
  ChevronDown,
  MessageSquare,
  Award,
  Megaphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const myClasses = [
  {
    id: 1,
    title: "Advanced Mathematics",
    image: "/images/courses/math.jpg",
    students: 124,
    lessons: 48,
    rating: 4.9,
    status: "Live",
    nextClass: "Today, 4:00 PM",
  },
  {
    id: 2,
    title: "Physics Mastery",
    image: "/images/courses/physics.jpg",
    students: 89,
    lessons: 55,
    rating: 4.8,
    status: "Live",
    nextClass: "Tomorrow, 10:00 AM",
  },
  {
    id: 3,
    title: "Statistics & Probability",
    image: "/images/courses/math.jpg",
    students: 67,
    lessons: 32,
    rating: 4.7,
    status: "Draft",
    nextClass: "Not scheduled",
  },
]

const pendingGrades = [
  {
    student: "Amara Osei",
    initials: "AO",
    avatarColor: "bg-primary",
    assignment: "Algebra Problem Set — Chapter 9",
    course: "Advanced Mathematics",
    submitted: "2 hours ago",
    urgent: true,
  },
  {
    student: "Liam Foster",
    initials: "LF",
    avatarColor: "bg-accent",
    assignment: "Differentiation Practice Questions",
    course: "Advanced Mathematics",
    submitted: "5 hours ago",
    urgent: false,
  },
  {
    student: "Sofia Reyes",
    initials: "SR",
    avatarColor: "bg-chart-3",
    assignment: "Waves & Optics Lab Report",
    course: "Physics Mastery",
    submitted: "Yesterday",
    urgent: false,
  },
  {
    student: "James Whitmore",
    initials: "JW",
    avatarColor: "bg-chart-4",
    assignment: "Newton's Laws Problem Set",
    course: "Physics Mastery",
    submitted: "Yesterday",
    urgent: false,
  },
]

const topStudents = [
  { name: "Amara Osei", initials: "AO", color: "bg-primary", grade: "A*", score: 98, trend: "up" },
  { name: "Sofia Reyes", initials: "SR", color: "bg-chart-3", grade: "A*", score: 96, trend: "up" },
  { name: "Liam Foster", initials: "LF", color: "bg-accent", grade: "A", score: 91, trend: "stable" },
  { name: "James Whitmore", initials: "JW", color: "bg-chart-4", grade: "A", score: 89, trend: "down" },
  { name: "Priya Nair", initials: "PN", color: "bg-chart-5", grade: "B+", score: 84, trend: "up" },
]

const schedule = [
  {
    subject: "Advanced Mathematics",
    topic: "Integration by Substitution",
    time: "Today, 4:00 PM",
    enrolled: 124,
    duration: "60 min",
    color: "bg-primary/10 border-primary/20",
    dot: "bg-primary",
  },
  {
    subject: "Physics Mastery",
    topic: "Quantum Mechanics Intro",
    time: "Tomorrow, 10:00 AM",
    enrolled: 89,
    duration: "75 min",
    color: "bg-accent/10 border-accent/20",
    dot: "bg-accent",
  },
  {
    subject: "Statistics & Probability",
    topic: "Hypothesis Testing",
    time: "Mar 3, 2:00 PM",
    enrolled: 67,
    duration: "60 min",
    color: "bg-chart-3/10 border-chart-3/20",
    dot: "bg-chart-3",
  },
]

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar role="teacher" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardTopbar userName="Dr. Sarah Chen" userRole="teacher" userInitials="SC" />

        <main className="flex-1 overflow-y-auto p-5 lg:p-7">
          <div className="max-w-7xl mx-auto space-y-7">

            {/* Welcome + quick actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-foreground">Welcome back, Dr. Chen!</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  You have 12 assignments to grade and 3 live classes this week.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="font-semibold gap-1.5">
                  <Megaphone className="w-4 h-4" /> Post Announcement
                </Button>
                <Button size="sm" className="font-semibold gap-1.5">
                  <Plus className="w-4 h-4" /> Create Class
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Users, label: "Total Students", value: "280", change: "+12 this month", up: true, color: "text-primary bg-primary/10" },
                { icon: BookOpen, label: "Active Courses", value: "3", change: "1 in draft", up: null, color: "text-chart-3 bg-chart-3/10" },
                { icon: ClipboardList, label: "Pending Grades", value: "12", change: "4 urgent", up: false, color: "text-destructive bg-destructive/10" },
                { icon: Star, label: "Avg. Rating", value: "4.9", change: "+0.1 this month", up: true, color: "text-accent bg-accent/10" },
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

                {/* My Classes */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">My Courses</h2>
                    <Button variant="ghost" size="sm" className="text-primary font-semibold gap-1">
                      Manage <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>

                  <Tabs defaultValue="all" className="space-y-4">
                    <TabsList className="bg-secondary rounded-xl p-1 h-auto">
                      {["all", "live", "draft"].map((t) => (
                        <TabsTrigger
                          key={t}
                          value={t}
                          className="rounded-lg text-sm font-semibold capitalize data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        >
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {["all", "live", "draft"].map((tab) => (
                      <TabsContent key={tab} value={tab} className="mt-4 space-y-4">
                        {myClasses
                          .filter((c) => tab === "all" || c.status.toLowerCase() === tab)
                          .map((course) => (
                            <div key={course.id} className="bg-card border border-border rounded-2xl overflow-hidden flex hover:shadow-md transition-shadow group">
                              <div className="relative w-28 sm:w-40 flex-shrink-0">
                                <Image
                                  src={course.image}
                                  alt={course.title}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className={cn(
                                  "absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full",
                                  course.status === "Live"
                                    ? "bg-chart-3/90 text-white"
                                    : "bg-secondary/90 text-muted-foreground"
                                )}>
                                  {course.status}
                                </div>
                              </div>
                              <div className="flex-1 p-4 min-w-0 flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                                      {course.title}
                                    </h3>
                                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                                      <span className="flex items-center gap-1">
                                        <Users className="w-3 h-3" /> {course.students} students
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Video className="w-3 h-3" /> {course.lessons} lessons
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-accent text-accent" /> {course.rating}
                                      </span>
                                    </div>
                                  </div>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors flex-shrink-0">
                                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                      </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-40 rounded-xl">
                                      <DropdownMenuItem className="rounded-lg cursor-pointer">
                                        <Eye className="w-4 h-4 mr-2" /> Preview
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="rounded-lg cursor-pointer">
                                        Edit Course
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="rounded-lg cursor-pointer text-destructive focus:text-destructive">
                                        Archive
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Clock className="w-3 h-3" />
                                    <span>{course.nextClass}</span>
                                  </div>
                                  <Button size="sm" variant="outline" className="font-semibold text-xs h-7">
                                    Manage
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>

                {/* Assignments to Grade */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Assignments to Grade</h2>
                    <span className="bg-destructive/10 text-destructive text-xs font-bold px-2.5 py-1 rounded-full">
                      12 pending
                    </span>
                  </div>
                  <div className="space-y-3">
                    {pendingGrades.map((item) => (
                      <div
                        key={`${item.student}-${item.assignment}`}
                        className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:shadow-sm transition-shadow cursor-pointer group"
                      >
                        <div className={`w-9 h-9 rounded-full ${item.avatarColor} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-xs font-bold text-white">{item.initials}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground text-sm truncate group-hover:text-primary transition-colors">
                            {item.assignment}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.student} · {item.course}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={cn(
                            "text-xs font-semibold",
                            item.urgent ? "text-destructive" : "text-muted-foreground"
                          )}>
                            {item.submitted}
                          </span>
                          {item.urgent && (
                            <AlertCircle className="w-4 h-4 text-destructive" />
                          )}
                        </div>
                        <Button size="sm" className="font-semibold text-xs h-7 flex-shrink-0">
                          Grade
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="space-y-7">

                {/* Upcoming Classes */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Upcoming Classes</h2>
                    <Clock className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-3">
                    {schedule.map((cls) => (
                      <div key={cls.topic} className={`border rounded-xl p-3.5 ${cls.color}`}>
                        <div className="flex items-start gap-2.5">
                          <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${cls.dot}`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-foreground text-sm truncate">{cls.topic}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{cls.subject}</p>
                            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                              <span className="text-xs font-semibold text-foreground">{cls.time}</span>
                              <span className="text-xs text-muted-foreground">·</span>
                              <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                                <Users className="w-3 h-3" /> {cls.enrolled}
                              </span>
                              <span className="text-xs text-muted-foreground">{cls.duration}</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full mt-3 font-semibold h-8 text-xs">
                          <Video className="w-3.5 h-3.5 mr-1.5" /> Start Live Class
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Students */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Top Students</h2>
                    <Award className="w-4 h-4 text-accent" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl overflow-hidden">
                    {topStudents.map((student, i) => (
                      <div
                        key={student.name}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors cursor-pointer",
                          i < topStudents.length - 1 && "border-b border-border"
                        )}
                      >
                        <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                        <div className={`w-8 h-8 rounded-full ${student.color} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-xs font-bold text-white">{student.initials}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground text-sm truncate">{student.name}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Progress value={student.score} className="h-1 flex-1" />
                            <span className="text-[10px] text-muted-foreground">{student.score}%</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-extrabold text-foreground">{student.grade}</span>
                          {student.trend === "up" ? (
                            <ChevronUp className="w-3.5 h-3.5 text-chart-3" />
                          ) : student.trend === "down" ? (
                            <ChevronDown className="w-3.5 h-3.5 text-destructive" />
                          ) : null}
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
                      <Plus className="w-3 h-3" /> Post New
                    </button>
                  </div>
                  <AnnouncementPanel limit={2} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
