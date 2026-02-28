"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { Bell, Megaphone, Calendar } from "lucide-react"
import api from "@/lib/api"

export default function StudentAnnouncements() {
    const [announcements, setAnnouncements] = useState<any[]>([])
    const [user, setUser] = useState<any>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Get user info
                const userRes = await api.get('/auth/me');
                setUser(userRes.data.user);

                // Get announcements
                const announceRes = await api.get('/announcements');
                if (announceRes.data.success) {
                    setAnnouncements(announceRes.data.announcements);
                }
            } catch (error) {
                console.error("Failed to fetch announcements", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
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
                    <div className="max-w-4xl mx-auto space-y-7">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                <Bell className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-extrabold text-foreground">Announcements</h1>
                                <p className="text-sm text-muted-foreground mt-1">Stay updated with the latest news and notices.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-4">
                                {announcements.length === 0 ? (
                                    <div className="text-center bg-card border border-border p-10 rounded-2xl shadow-sm text-muted-foreground">
                                        No announcements yet.
                                    </div>
                                ) : announcements.map((item: any) => (
                                    <div key={item._id || item.id} className="bg-card border border-border p-6 rounded-2xl shadow-sm relative overflow-hidden">
                                        {item.priority === 'high' && (
                                            <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
                                        )}
                                        {item.priority === 'normal' && (
                                            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                                        )}
                                        {item.priority === 'low' && (
                                            <div className="absolute top-0 left-0 w-1 h-full bg-muted-foreground" />
                                        )}

                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                                                {item.priority === 'high' && <Megaphone className="w-4 h-4 text-destructive" />}
                                                {item.title}
                                            </h3>
                                            <span className="text-xs font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> {new Date(item.createdAt || item.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-foreground/80 leading-relaxed">
                                            {item.content}
                                        </p>
                                        <div className="mt-4 text-xs font-semibold text-muted-foreground">
                                            Posted by: <span className="text-primary">{item.author?.name || "Admin"}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                </main>
            </div>
        </div>
    )
}
