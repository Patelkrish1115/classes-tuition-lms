"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { Button } from "@/components/ui/button"
import { User, Mail, Lock, Camera } from "lucide-react"
import api from "@/lib/api"

export default function StudentProfile() {
    const [user, setUser] = useState<any>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get('/auth/me');
                if (res.data.success) {
                    setUser(res.data.user)
                }
            } catch (error) {
                console.error("Failed to fetch profile", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchUser()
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
                    <div className="max-w-3xl mx-auto space-y-7">
                        <div>
                            <h1 className="text-2xl font-extrabold text-foreground">Profile & Settings</h1>
                            <p className="text-sm text-muted-foreground mt-1">Manage your account information and preferences.</p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                            <div className="h-32 bg-primary/20 relative">
                                {/* Cover Photo Area */}
                                <div className="absolute -bottom-12 left-8">
                                    <div className="relative w-24 h-24 rounded-full border-4 border-card bg-primary flex items-center justify-center text-3xl font-extrabold text-primary-foreground shadow-md">
                                        {user?.name ? user.name.substring(0, 2).toUpperCase() : "ST"}
                                        <button className="absolute bottom-0 right-0 p-1.5 bg-sidebar-foreground text-sidebar rounded-full hover:bg-primary transition-colors cursor-pointer border-2 border-card">
                                            <Camera className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-16 p-8">
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-foreground flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" /> Full Name
                                            </label>
                                            <input
                                                type="text"
                                                defaultValue={user?.name || ""}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-foreground flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-muted-foreground" /> Email Address
                                            </label>
                                            <input
                                                type="email"
                                                defaultValue={user?.email || ""}
                                                disabled
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/50 text-muted-foreground focus:outline-none cursor-not-allowed"
                                            />
                                            <p className="text-[10px] text-muted-foreground mt-1">Contact support to change your email.</p>
                                        </div>
                                    </div>

                                    <hr className="border-border" />

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-foreground flex items-center gap-2">
                                            <Lock className="w-4 h-4 text-muted-foreground" /> Change Password
                                        </label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <input
                                                type="password"
                                                placeholder="New Password"
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow"
                                            />
                                            <input
                                                type="password"
                                                placeholder="Confirm New Password"
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-4">
                                        <Button type="button" className="font-bold px-8">Save Changes</Button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    )
}
