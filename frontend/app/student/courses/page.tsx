"use client"

import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import Image from "next/image"
import Link from "next/link"
import { Play, ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useState, useEffect } from "react"
import api from "@/lib/api"

export default function StudentCourses() {
    const [courses, setCourses] = useState<any[]>([])
    const [user, setUser] = useState<any>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // 1. Get current user to hook topbar details and check enrollment
                const userRes = await api.get('/auth/me');
                const currentUser = userRes.data.user;
                setUser(currentUser);

                // 2. Fetch all courses and filter where this user is enrolled
                const coursesRes = await api.get('/courses');
                if (coursesRes.data.success) {
                    const allCourses = coursesRes.data.courses;
                    // Mocking enrollment for demo if the backend list is empty, else strict filter
                    const enrolled = allCourses.filter((c: any) =>
                        c.studentsEnrolled.includes(currentUser._id)
                    );
                    setCourses(enrolled.length > 0 ? enrolled : allCourses.slice(0, 2)); // Show 2 generic courses as a fallback if no purchases yet for demo purposes
                }
            } catch (error) {
                console.error("Failed to load courses", error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchDashboardData()
    }, [])

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
            </div>
        )
    }

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <DashboardSidebar role={user?.role || "student"} />

            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardTopbar
                    userName={user?.name || "Student"}
                    userRole={user?.role || "student"}
                    userInitials={user?.name ? user.name.substring(0, 2).toUpperCase() : "ST"}
                />

                <main className="flex-1 overflow-y-auto p-5 lg:p-7">
                    <div className="max-w-7xl mx-auto space-y-7">
                        <div>
                            <h1 className="text-2xl font-extrabold text-foreground">My Purchased Courses</h1>
                            <p className="text-sm text-muted-foreground mt-1">Pick up right where you left off.</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course: any, index: number) => {
                                // Dummy progress calc if no real videos tracked yet
                                const prog = course.progress || (index === 0 ? 75 : 42);
                                const totalLes = course.totalLessons || 10;
                                const compLes = Math.floor((prog / 100) * totalLes);

                                return (
                                    <div key={course._id || course.id || index} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
                                        <div className="relative h-48 w-full flex-shrink-0 bg-muted">
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <BookOpen className="w-12 h-12 text-muted-foreground/30" />
                                            </div>
                                        </div>
                                        <div className="p-5 flex flex-col flex-1">
                                            <span className="text-[10px] font-bold text-primary bg-primary/10 w-fit px-2 py-0.5 rounded-full mb-2">
                                                {course.category}
                                            </span>
                                            <h3 className="font-extrabold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                                {course.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mt-1 mb-4">
                                                by {course.teacher?.name || "Instructor"}
                                            </p>

                                            <div className="mt-auto space-y-4">
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-xs font-semibold">
                                                        <span>Progress</span>
                                                        <span>{prog}%</span>
                                                    </div>
                                                    <Progress value={prog} className="h-2" />
                                                    <p className="text-xs text-muted-foreground">
                                                        {compLes} of {totalLes} lessons completed
                                                    </p>
                                                </div>
                                                <Button className="w-full font-bold" asChild>
                                                    <Link href={`/student/courses/${course._id || course.id}`}>
                                                        <Play className="w-4 h-4 mr-2" />
                                                        Resume Lesson
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                    </div>
                </main>
            </div>
        </div>
    )
}
