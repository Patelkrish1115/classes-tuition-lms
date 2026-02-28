import { Bell, AlertCircle, Info, Megaphone, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Announcement {
  id: number
  title: string
  content: string
  author: string
  date: string
  priority: "high" | "medium" | "info"
  category: string
}

const announcements: Announcement[] = [
  {
    id: 1,
    title: "Mock Exams — Week of March 10th",
    content:
      "All mock exams for O-Level and A-Level students will take place the week of March 10th. Please check your schedule and ensure you have completed all revision materials.",
    author: "Admin Team",
    date: "Feb 28, 2026",
    priority: "high",
    category: "Exams",
  },
  {
    id: 2,
    title: "New Physics Course Now Live",
    content:
      "Prof. David Kim has launched his advanced Physics Mastery course. Enroll now to access 55 hours of video content, practice problems, and live Q&A sessions.",
    author: "EduFlow Platform",
    date: "Feb 26, 2026",
    priority: "info",
    category: "Courses",
  },
  {
    id: 3,
    title: "System Maintenance — Saturday 2am–4am",
    content:
      "EduFlow will undergo scheduled maintenance this Saturday from 2:00am to 4:00am. The platform will be temporarily unavailable during this window.",
    author: "Technical Team",
    date: "Feb 25, 2026",
    priority: "medium",
    category: "System",
  },
  {
    id: 4,
    title: "Holiday Class Schedule Update",
    content:
      "Classes during the half-term break (March 15–19) will follow a reduced schedule. Please review the updated timetable in your student portal.",
    author: "Dr. Sarah Chen",
    date: "Feb 24, 2026",
    priority: "medium",
    category: "Schedule",
  },
  {
    id: 5,
    title: "Congratulations to Our Top Performers!",
    content:
      "A huge congratulations to all students who achieved distinction grades in the January assessments. Your hard work and dedication is truly inspiring!",
    author: "Principal's Office",
    date: "Feb 22, 2026",
    priority: "info",
    category: "Achievement",
  },
]

const priorityConfig = {
  high: {
    icon: AlertCircle,
    bg: "bg-destructive/8 border-destructive/20",
    iconColor: "text-destructive",
    badge: "bg-destructive/10 text-destructive",
    badgeText: "Urgent",
  },
  medium: {
    icon: Megaphone,
    bg: "bg-accent/8 border-accent/20",
    iconColor: "text-accent",
    badge: "bg-accent/15 text-accent-foreground",
    badgeText: "Notice",
  },
  info: {
    icon: Info,
    bg: "bg-primary/5 border-primary/15",
    iconColor: "text-primary",
    badge: "bg-primary/10 text-primary",
    badgeText: "Info",
  },
}

interface AnnouncementPanelProps {
  limit?: number
  showAll?: boolean
}

export function AnnouncementPanel({ limit = 5, showAll = false }: AnnouncementPanelProps) {
  const displayed = showAll ? announcements : announcements.slice(0, limit)

  return (
    <div className="space-y-3">
      {displayed.map((ann) => {
        const config = priorityConfig[ann.priority]
        return (
          <div
            key={ann.id}
            className={cn(
              "border rounded-xl p-4 hover:shadow-sm transition-shadow cursor-pointer group",
              config.bg
            )}
          >
            <div className="flex items-start gap-3">
              <div className={cn("mt-0.5 flex-shrink-0", config.iconColor)}>
                <config.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-foreground text-sm leading-snug">{ann.title}</h4>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", config.badge)}>
                      {config.badgeText}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                  {ann.content}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[11px] font-medium text-muted-foreground">{ann.author}</span>
                  <span className="text-[11px] text-muted-foreground">·</span>
                  <span className="text-[11px] text-muted-foreground">{ann.date}</span>
                  <span className="text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded-full">
                    {ann.category}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:text-foreground transition-colors" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
