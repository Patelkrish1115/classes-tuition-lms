"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/lms/dashboard-sidebar"
import { DashboardTopbar } from "@/components/lms/dashboard-topbar"
import { Download, Receipt, Search } from "lucide-react"
import api from "@/lib/api"

export default function StudentPayments() {
    const [payments, setPayments] = useState<any[]>([])
    const [user, setUser] = useState<any>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                // Get user info
                const userRes = await api.get('/auth/me');
                setUser(userRes.data.user);

                // Get payments
                const paymentsRes = await api.get('/payments/my-payments');
                if (paymentsRes.data.success) {
                    setPayments(paymentsRes.data.payments);
                }
            } catch (error) {
                console.error("Failed to fetch payments", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchPayments()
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
                    <div className="max-w-5xl mx-auto space-y-7">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-extrabold text-foreground">Payment History</h1>
                                <p className="text-sm text-muted-foreground mt-1">View all your transactions and download invoices.</p>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search invoices..."
                                    className="pl-9 pr-4 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-full sm:w-64"
                                />
                            </div>
                        </div>

                        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                                        <tr>
                                            <th className="px-6 py-4 font-bold">Invoice ID</th>
                                            <th className="px-6 py-4 font-bold">Course</th>
                                            <th className="px-6 py-4 font-bold">Date</th>
                                            <th className="px-6 py-4 font-bold">Amount</th>
                                            <th className="px-6 py-4 font-bold">Method</th>
                                            <th className="px-6 py-4 font-bold">Status</th>
                                            <th className="px-6 py-4 font-bold text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.length === 0 ? (
                                            <tr>
                                                <td colSpan={7} className="px-6 py-10 text-center text-muted-foreground">
                                                    No transactions found.
                                                </td>
                                            </tr>
                                        ) : payments.map((payment: any, index: number) => (
                                            <tr key={payment._id || index} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                                <td className="px-6 py-4 font-medium text-foreground flex items-center gap-2">
                                                    <Receipt className="w-4 h-4 text-muted-foreground" />
                                                    {payment.razorpayOrderId || `INV-${index + 100}`}
                                                </td>
                                                <td className="px-6 py-4 truncate max-w-[200px]">{payment.courseDetails?.title || "Unknown Course"}</td>
                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {new Date(payment.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 font-bold text-foreground">
                                                    ₹{payment.amount}
                                                </td>
                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {payment.paymentMethod === "razorpay" ? "Razorpay" : payment.paymentMethod}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${payment.status === "completed"
                                                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                        : payment.status === "failed"
                                                            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                                        }`}>
                                                        {payment.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors cursor-pointer" title="Download Invoice">
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    )
}
