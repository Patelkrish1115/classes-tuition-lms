"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  GraduationCap,
  ChevronLeft,
  Play,
  CheckCircle2,
  Lock,
  ChevronDown,
  ChevronUp,
  Star,
  Users,
  Clock,
  Award,
  MessageSquare,
  FileText,
  Download,
  ThumbsUp,
  Volume2,
  Maximize2,
  Settings,
  SkipForward,
  SkipBack,
  Pause,
  BookOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const curriculum = [
  {
    section: "Section 1: Foundations of Calculus",
    lessons: [
      { id: 1, title: "Introduction to Limits", duration: "18:24", completed: true, free: true },
      { id: 2, title: "Understanding Continuity", duration: "22:10", completed: true, free: true },
      { id: 3, title: "The Derivative — Concept & Notation", duration: "31:05", completed: true, free: false },
      { id: 4, title: "Rules of Differentiation", duration: "28:44", completed: true, free: false },
    ],
  },
  {
    section: "Section 2: Differentiation Techniques",
    lessons: [
      { id: 5, title: "Chain Rule", duration: "25:30", completed: true, free: false },
      { id: 6, title: "Product & Quotient Rules", duration: "29:12", completed: true, free: false },
      { id: 7, title: "Implicit Differentiation", duration: "33:45", completed: false, free: false },
      { id: 8, title: "Higher-Order Derivatives", duration: "21:18", completed: false, free: false },
    ],
  },
  {
    section: "Section 3: Integration",
    lessons: [
      { id: 9, title: "Introduction to Antiderivatives", duration: "26:15", completed: false, free: false },
      { id: 10, title: "Integration by Parts", duration: "34:22", completed: false, free: false },
      { id: 11, title: "Definite Integrals", duration: "38:10", completed: false, free: false },
      { id: 12, title: "Applications of Integration", duration: "42:55", completed: false, free: false },
    ],
  },
  {
    section: "Section 4: Advanced Topics",
    lessons: [
      { id: 13, title: "Differential Equations (Intro)", duration: "44:30", completed: false, free: false, locked: true },
      { id: 14, title: "Taylor & Maclaurin Series", duration: "51:05", completed: false, free: false, locked: true },
      { id: 15, title: "Multivariable Calculus Overview", duration: "48:20", completed: false, free: false, locked: true },
    ],
  },
]

const reviews = [
  { name: "Amara O.", rating: 5, date: "Feb 20, 2026", text: "Dr. Chen explains everything so clearly. I went from failing to getting an A*!" },
  { name: "Liam F.", rating: 5, date: "Feb 15, 2026", text: "The practice problems after each lesson are incredibly helpful. Best maths course online." },
  { name: "Sofia R.", rating: 4, date: "Feb 10, 2026", text: "Very comprehensive and well-structured. Would love even more worked examples." },
]

const resources = [
  { title: "Week 1–4 Notes (PDF)", size: "2.4 MB" },
  { title: "Formula Reference Sheet", size: "512 KB" },
  { title: "Practice Problem Sets 1–3", size: "1.1 MB" },
  { title: "Past Paper Collection 2020–2025", size: "8.2 MB" },
]

const allLessons = curriculum.flatMap((s) => s.lessons)
const completedCount = allLessons.filter((l) => l.completed).length

export default function CoursePage() {
  const [activeLesson, setActiveLesson] = useState(allLessons.find((l) => !l.completed) || allLessons[6])
  const [openSections, setOpenSections] = useState<number[]>([0, 1])
  const [playing, setPlaying] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const toggleSection = (idx: number) => {
    setOpenSections((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="h-14 bg-sidebar border-b border-sidebar-border flex items-center px-4 gap-4 sticky top-0 z-50">
        <Link href="/student" className="flex items-center gap-2 text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span className="text-sm font-semibold hidden sm:inline">Back to Dashboard</span>
        </Link>
        <div className="h-5 w-px bg-sidebar-border mx-1 hidden sm:block" />
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-sidebar-foreground truncate">Advanced Mathematics</p>
            <p className="text-[11px] text-sidebar-foreground/50 hidden sm:block">Dr. Sarah Chen</p>
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-sidebar-foreground/60">{completedCount}/{allLessons.length} lessons</span>
            <div className="w-32 h-1.5 bg-sidebar-accent rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${(completedCount / allLessons.length) * 100}%` }}
              />
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent text-xs font-semibold"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <BookOpen className="w-4 h-4 mr-1.5" />
            <span className="hidden sm:inline">Course Content</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main video area */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Video player */}
          <div className="bg-black relative" style={{ aspectRatio: "16/9", maxHeight: "65vh" }}>
            <Image
              src="/images/courses/math.jpg"
              alt="Course video thumbnail"
              fill
              className="object-cover opacity-40"
            />
            {/* Play overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => setPlaying(!playing)}
                className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? (
                  <Pause className="w-7 h-7 text-primary-foreground" />
                ) : (
                  <Play className="w-7 h-7 text-primary-foreground ml-1" />
                )}
              </button>
            </div>

            {/* Now playing label */}
            <div className="absolute top-4 left-4 bg-background/80 backdrop-blur rounded-lg px-3 py-1.5">
              <p className="text-xs font-bold text-foreground">{activeLesson.title}</p>
            </div>

            {/* Video controls bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-4 py-3">
              {/* Progress */}
              <div className="w-full h-1 bg-white/20 rounded-full mb-3 cursor-pointer group">
                <div className="h-full bg-primary rounded-full w-[38%] group-hover:bg-primary/90 transition-colors" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="text-white/70 hover:text-white transition-colors p-1" aria-label="Skip back">
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPlaying(!playing)}
                    className="text-white hover:text-primary transition-colors p-1"
                    aria-label={playing ? "Pause" : "Play"}
                  >
                    {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <button className="text-white/70 hover:text-white transition-colors p-1" aria-label="Skip forward">
                    <SkipForward className="w-4 h-4" />
                  </button>
                  <span className="text-white/60 text-xs ml-1">11:54 / {activeLesson.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-white/70 hover:text-white transition-colors p-1" aria-label="Volume">
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button className="text-white/70 hover:text-white transition-colors p-1" aria-label="Settings">
                    <Settings className="w-4 h-4" />
                  </button>
                  <button className="text-white/70 hover:text-white transition-colors p-1" aria-label="Fullscreen">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson info & tabs */}
          <div className="p-5 lg:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-xl font-extrabold text-foreground">{activeLesson.title}</h1>
                <p className="text-sm text-muted-foreground mt-1">Dr. Sarah Chen · Advanced Mathematics</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="font-semibold gap-1.5"
                  onClick={() => {
                    const idx = allLessons.findIndex((l) => l.id === activeLesson.id)
                    if (idx > 0) setActiveLesson(allLessons[idx - 1])
                  }}
                >
                  <SkipBack className="w-3.5 h-3.5" /> Prev
                </Button>
                <Button
                  size="sm"
                  className="font-semibold gap-1.5"
                  onClick={() => {
                    const idx = allLessons.findIndex((l) => l.id === activeLesson.id)
                    if (idx < allLessons.length - 1) setActiveLesson(allLessons[idx + 1])
                  }}
                >
                  Next <SkipForward className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            <Tabs defaultValue="overview">
              <TabsList className="bg-secondary rounded-xl p-1 h-auto gap-1">
                {["overview", "resources", "qa", "reviews"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="rounded-lg text-sm font-semibold capitalize data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    {tab === "qa" ? "Q&A" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="overview" className="mt-5">
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { icon: Clock, label: "Duration", value: activeLesson.duration },
                    { icon: Users, label: "Students", value: "3,420" },
                    { icon: Award, label: "Certificate", value: "On completion" },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary/50 rounded-xl p-4 flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="text-sm font-bold text-foreground">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="prose-sm text-muted-foreground leading-relaxed space-y-3">
                  <p>
                    In this lesson, you will master the core techniques of differentiation, building on the
                    foundational limit concept. We cover the product rule, quotient rule, and chain rule with
                    detailed worked examples and practice problems.
                  </p>
                  <p>
                    By the end of this lesson, you will be able to differentiate complex composite functions,
                    identify when to apply each rule, and solve real-world applied problems involving rates of change.
                  </p>
                  <div className="bg-primary/5 border border-primary/15 rounded-xl p-4">
                    <p className="font-bold text-foreground text-sm mb-2">What you will learn:</p>
                    <ul className="space-y-1.5 text-sm">
                      {[
                        "Apply the product rule to differentiate products of two functions",
                        "Use the quotient rule for rational functions",
                        "Master the chain rule for composite functions",
                        "Solve optimisation problems using derivatives",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="resources" className="mt-5">
                <div className="space-y-3">
                  {resources.map((r) => (
                    <div
                      key={r.title}
                      className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:shadow-sm transition-shadow"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm truncate">{r.title}</p>
                        <p className="text-xs text-muted-foreground">{r.size}</p>
                      </div>
                      <button className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="qa" className="mt-5">
                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-xl p-5">
                    <p className="font-semibold text-foreground text-sm mb-3">Ask a question about this lesson:</p>
                    <textarea
                      rows={3}
                      placeholder="Type your question here..."
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    />
                    <Button size="sm" className="mt-3 font-semibold">
                      <MessageSquare className="w-4 h-4 mr-1.5" /> Post Question
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">23 questions asked about this lesson</p>
                  {[
                    {
                      q: "When should I use the product rule vs the chain rule?",
                      a: "Great question! Use the product rule when two functions are multiplied together (e.g. x²·sin(x)), and the chain rule when one function is composed inside another (e.g. sin(x²)).",
                      author: "Dr. Sarah Chen",
                      likes: 47,
                    },
                    {
                      q: "Is there a shortcut for differentiating polynomials?",
                      a: "Yes! For any term axⁿ, the derivative is simply naxⁿ⁻¹. This is the power rule and it is the most frequently used differentiation technique.",
                      author: "Dr. Sarah Chen",
                      likes: 31,
                    },
                  ].map((item, i) => (
                    <div key={i} className="bg-card border border-border rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-semibold text-foreground text-sm">{item.q}</p>
                      </div>
                      <div className="bg-primary/5 border border-primary/15 rounded-xl p-3">
                        <p className="text-xs font-bold text-primary mb-1">{item.author} (Teacher)</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <ThumbsUp className="w-3.5 h-3.5" /> {item.likes} helpful
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-5">
                <div className="flex items-center gap-6 mb-6 p-5 bg-secondary/40 rounded-2xl">
                  <div className="text-center">
                    <p className="text-5xl font-extrabold text-foreground">4.9</p>
                    <div className="flex gap-0.5 mt-1 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">3,420 ratings</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-2">{star}</span>
                        <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent rounded-full"
                            style={{ width: star === 5 ? "84%" : star === 4 ? "12%" : "2%" }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground w-6 text-right">
                          {star === 5 ? "84%" : star === 4 ? "12%" : "2%"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.name} className="bg-card border border-border rounded-xl p-4">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-primary-foreground">
                              {review.name.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-bold text-foreground text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Curriculum sidebar */}
        <aside
          className={cn(
            "border-l border-border bg-card flex-col overflow-hidden transition-all duration-300",
            sidebarCollapsed ? "hidden" : "hidden lg:flex lg:w-80 xl:w-96"
          )}
        >
          <div className="p-4 border-b border-border">
            <h2 className="font-extrabold text-foreground">Course Content</h2>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={(completedCount / allLessons.length) * 100} className="flex-1 h-1.5" />
              <span className="text-xs font-bold text-foreground">
                {completedCount}/{allLessons.length}
              </span>
            </div>
          </div>

          <div className="overflow-y-auto flex-1">
            {curriculum.map((section, sIdx) => (
              <div key={sIdx} className="border-b border-border last:border-0">
                <button
                  className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-secondary/50 transition-colors text-left gap-3"
                  onClick={() => toggleSection(sIdx)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground text-sm leading-snug">{section.section}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {section.lessons.filter((l) => l.completed).length}/{section.lessons.length} completed
                    </p>
                  </div>
                  {openSections.includes(sIdx) ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                </button>

                {openSections.includes(sIdx) && (
                  <div>
                    {section.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLesson.id
                      const isLocked = (lesson as { locked?: boolean }).locked

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => !isLocked && setActiveLesson(lesson)}
                          disabled={isLocked}
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors group",
                            isActive
                              ? "bg-primary/10 border-r-2 border-primary"
                              : isLocked
                              ? "opacity-60 cursor-not-allowed"
                              : "hover:bg-secondary/50 cursor-pointer"
                          )}
                        >
                          <div className="flex-shrink-0 mt-0.5">
                            {isLocked ? (
                              <Lock className="w-4 h-4 text-muted-foreground" />
                            ) : lesson.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                            ) : isActive ? (
                              <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              </div>
                            ) : (
                              <Play className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={cn(
                                "text-xs font-semibold leading-snug",
                                isActive ? "text-primary" : "text-foreground"
                              )}
                            >
                              {lesson.title}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-muted-foreground">{lesson.duration}</span>
                              {isLocked && (
                                <span className="text-[10px] bg-accent/15 text-accent-foreground px-1.5 py-0.5 rounded-full font-bold">
                                  Premium
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Upgrade banner */}
          <div className="p-4 border-t border-border">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
              <Lock className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm font-bold text-foreground">Unlock All Lessons</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Upgrade to Premium to access all 48 lessons, resources, and your certificate.
              </p>
              <Button size="sm" className="mt-3 w-full font-bold">
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
