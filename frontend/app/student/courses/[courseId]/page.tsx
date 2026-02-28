"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { PlayCircle, CheckCircle, FileText, Lock } from "lucide-react"

const lessons = [
    { id: 1, title: "Introduction to Calculus", duration: "12:45", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { id: 2, title: "Limits and Continuity", duration: "18:20", completed: true, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { id: 3, title: "Derivatives Basics", duration: "24:10", completed: false, videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", current: true },
    { id: 4, title: "Applications of Derivatives", duration: "30:05", completed: false, locked: true },
    { id: 5, title: "Integration Techniques", duration: "45:00", completed: false, locked: true },
]

export default function CourseVideoPlayer({ params }: { params: { courseId: string } }) {
    const [activeLesson, setActiveLesson] = useState(lessons[2])

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <DashboardSidebar role="student" />

            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardTopbar userName="Jamie Wilson" userRole="student" userInitials="JW" />

                <main className="flex-1 overflow-hidden flex flex-col lg:flex-row">
                    {/* Main Video Area */}
                    <div className="flex-1 flex flex-col h-full overflow-y-auto">
                        <div className="w-full bg-black aspect-video relative">
                            {/* Note: In a real app, integrate Cloudflare Stream player iframe or library here */}
                            <video
                                controls
                                className="w-full h-full object-contain"
                                src={activeLesson?.videoUrl}
                                poster="/placeholder-video.jpg"
                            >
                                Your browser does not support the video tag.
                            </video>
                        </div>
                        <div className="p-6 md:p-8 max-w-4xl">
                            <h1 className="text-3xl font-extrabold text-foreground mb-2">
                                {activeLesson?.title || "Lesson Title"}
                            </h1>
                            <p className="text-muted-foreground text-sm mb-6">
                                Instructor: Dr. Sarah Chen • {activeLesson?.duration}
                            </p>

                            <div className="prose prose-sm dark:prose-invert max-w-none">
                                <h3 className="text-xl font-bold">About this lesson</h3>
                                <p>
                                    In this lesson, we will cover the fundamental concepts and practical applications.
                                    Make sure you have completed the previous prerequisite modules before diving into this section.
                                </p>
                                <p>
                                    At the end of the video, there will be a short assignment to test your knowledge.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Playlist */}
                    <div className="w-full lg:w-[400px] border-l border-border bg-sidebar h-full flex flex-col shrink-0">
                        <div className="p-5 border-b border-border">
                            <h2 className="font-extrabold text-lg">Course Curriculum</h2>
                            <p className="text-xs text-muted-foreground mt-1">2/5 lessons completed</p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-3 space-y-2">
                            {lessons.map((lesson) => (
                                <button
                                    key={lesson.id}
                                    onClick={() => !lesson.locked && setActiveLesson(lesson)}
                                    disabled={lesson.locked}
                                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition-colors ${activeLesson.id === lesson.id
                                            ? "bg-primary/10 border border-primary/20"
                                            : lesson.locked
                                                ? "opacity-50 cursor-not-allowed"
                                                : "hover:bg-accent/10"
                                        }`}
                                >
                                    <div className="mt-0.5 shrink-0">
                                        {lesson.completed ? (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        ) : lesson.locked ? (
                                            <Lock className="w-5 h-5 text-muted-foreground" />
                                        ) : activeLesson.id === lesson.id ? (
                                            <PlayCircle className="w-5 h-5 text-primary" />
                                        ) : (
                                            <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm font-semibold truncate ${activeLesson.id === lesson.id ? "text-primary" : "text-foreground"}`}>
                                            {lesson.title}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                <PlayCircle className="w-3 h-3" /> {lesson.duration}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
