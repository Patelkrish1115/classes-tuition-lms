"use client"

import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { AnnouncementPanel } from "@/components/lms/announcement-panel"
import Image from "next/image"
import Link from "next/link"
import {
  BookOpen,
  Clock,
  TrendingUp,
  Award,
  Play,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Star,
  Flame,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const enrolledCourses = [
  {
    id: 1,
    title: "Advanced Mathematics",
    teacher: "Dr. Sarah Chen",
    image: "/images/courses/math.jpg",
    progress: 75,
    nextLesson: "Integration by Parts",
    totalLessons: 48,
    completedLessons: 36,
    category: "Mathematics",
  },
  {
    id: 2,
    title: "Biology & Chemistry",
    teacher: "Prof. James Okafor",
    image: "/images/courses/science.jpg",
    progress: 42,
    nextLesson: "Cell Division & Mitosis",
    totalLessons: 52,
    completedLessons: 22,
    category: "Science",
  },
  {
    id: 3,
    title: "English Literature",
    teacher: "Ms. Priya Sharma",
    image: "/images/courses/english.jpg",
    progress: 90,
    nextLesson: "Final Essay Submission",
    totalLessons: 36,
    completedLessons: 32,
    category: "English",
  },
]

const upcomingClasses = [
  {
    subject: "Mathematics",
    topic: "Differentiation Techniques",
    teacher: "Dr. Sarah Chen",
    time: "Today, 4:00 PM",
    duration: "60 min",
    color: "bg-primary/10 border-primary/20",
    dot: "bg-primary",
  },
  {
    subject: "Science",
    topic: "Organic Chemistry Lab Review",
    teacher: "Prof. James Okafor",
    time: "Tomorrow, 10:00 AM",
    duration: "90 min",
    color: "bg-accent/10 border-accent/20",
    dot: "bg-accent",
  },
  {
    subject: "English",
    topic: "Essay Workshop — Feedback Session",
    teacher: "Ms. Priya Sharma",
    time: "Mar 2, 2:00 PM",
    duration: "45 min",
    color: "bg-chart-4/10 border-chart-4/20",
    dot: "bg-chart-4",
  },
]

const pendingAssignments = [
  {
    title: "Algebra Problem Set — Chapter 9",
    subject: "Mathematics",
    due: "Due Tomorrow",
    urgent: true,
  },
  {
    title: "Photosynthesis Lab Report",
    subject: "Science",
    due: "Due Mar 3",
    urgent: false,
  },
  {
    title: "Shakespearean Analysis Essay",
    subject: "English",
    due: "Due Mar 5",
    urgent: false,
  },
]

export default function StudentDashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar role="student" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardTopbar userName="Jamie Wilson" userRole="student" userInitials="JW" />

        <main className="flex-1 overflow-y-auto p-5 lg:p-7">
          <div className="max-w-7xl mx-auto space-y-7">

            {/* Welcome + streak */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-foreground">Good afternoon, Jamie!</h1>
                <p className="text-sm text-muted-foreground mt-1">You have 3 assignments due this week. Keep going!</p>
              </div>
              <div className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-2xl px-4 py-2.5">
                <Flame className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Study Streak</p>
                  <p className="font-extrabold text-foreground text-lg leading-none">12 days</p>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: BookOpen, label: "Enrolled Courses", value: "6", color: "text-primary bg-primary/10" },
                { icon: CheckCircle2, label: "Completed", value: "2", color: "text-chart-4 bg-chart-4/10" },
                { icon: Award, label: "Certificates", value: "1", color: "text-accent bg-accent/10" },
                { icon: TrendingUp, label: "Overall Progress", value: "68%", color: "text-chart-3 bg-chart-3/10" },
              ].map((stat) => (
                <div key={stat.label} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-7">
              {/* Main content: courses + assignments */}
              <div className="lg:col-span-2 space-y-7">

                {/* Continue Learning */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Continue Learning</h2>
                    <Link href="/student/course" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                      View all <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => (
                      <div key={course.id} className="bg-card border border-border rounded-2xl overflow-hidden flex hover:shadow-md transition-shadow group">
                        <div className="relative w-32 sm:w-44 flex-shrink-0">
                          <Image
                            src={course.image}
                            alt={course.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 p-4 min-w-0 flex flex-col justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                              {course.category}
                            </span>
                            <h3 className="font-bold text-foreground mt-1.5 group-hover:text-primary transition-colors truncate">
                              {course.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">by {course.teacher}</p>
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                              <span className="flex items-center gap-1">
                                <Play className="w-3 h-3" /> Next: {course.nextLesson}
                              </span>
                              <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Progress value={course.progress} className="flex-1 h-2" />
                              <span className="text-xs font-bold text-foreground w-8 text-right">{course.progress}%</span>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" asChild className="self-start font-semibold text-xs">
                            <Link href={`/student/course?id=${course.id}`}>
                              <Play className="w-3 h-3 mr-1 fill-primary text-primary" />
                              Resume
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pending Assignments */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Pending Assignments</h2>
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
                      {pendingAssignments.length} due
                    </span>
                  </div>
                  <div className="space-y-3">
                    {pendingAssignments.map((assignment) => (
                      <div
                        key={assignment.title}
                        className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:shadow-sm transition-shadow cursor-pointer group"
                      >
                        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${assignment.urgent ? "bg-destructive" : "bg-chart-3"}`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground text-sm truncate group-hover:text-primary transition-colors">
                            {assignment.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">{assignment.subject}</p>
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${
                          assignment.urgent
                            ? "bg-destructive/10 text-destructive"
                            : "bg-secondary text-muted-foreground"
                        }`}>
                          {assignment.due}
                        </span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column: schedule + announcements */}
              <div className="space-y-7">

                {/* Upcoming Classes */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Upcoming Classes</h2>
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-3">
                    {upcomingClasses.map((cls) => (
                      <div
                        key={cls.topic}
                        className={`border rounded-xl p-3.5 cursor-pointer hover:shadow-sm transition-shadow ${cls.color}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${cls.dot}`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-foreground text-sm truncate">{cls.topic}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{cls.teacher}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-xs font-semibold text-foreground">{cls.time}</span>
                              <span className="text-xs text-muted-foreground">·</span>
                              <span className="text-xs text-muted-foreground">{cls.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Announcements */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-foreground">Announcements</h2>
                    <Link href="#" className="text-sm font-semibold text-primary hover:underline">View all</Link>
                  </div>
                  <AnnouncementPanel limit={3} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
