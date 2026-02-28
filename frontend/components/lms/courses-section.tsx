"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, Users, Clock, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const categories = ["All", "Mathematics", "Science", "English", "Computing", "History", "Physics"]

const courses = [
  {
    id: 1,
    title: "Advanced Mathematics",
    subtitle: "Algebra, Calculus & Statistics",
    teacher: "Dr. Sarah Chen",
    rating: 4.9,
    students: 3420,
    duration: "48 hours",
    price: 49,
    image: "/images/courses/math.jpg",
    category: "Mathematics",
    badge: "Bestseller",
    badgeColor: "bg-accent text-accent-foreground",
    level: "Advanced",
  },
  {
    id: 2,
    title: "Biology & Chemistry",
    subtitle: "Core Sciences for O & A Level",
    teacher: "Prof. James Okafor",
    rating: 4.8,
    students: 2851,
    duration: "52 hours",
    price: 59,
    image: "/images/courses/science.jpg",
    category: "Science",
    badge: "Top Rated",
    badgeColor: "bg-primary/15 text-primary",
    level: "Intermediate",
  },
  {
    id: 3,
    title: "English Literature & Language",
    subtitle: "Essay Writing, Comprehension & Grammar",
    teacher: "Ms. Priya Sharma",
    rating: 4.9,
    students: 4102,
    duration: "36 hours",
    price: 39,
    image: "/images/courses/english.jpg",
    category: "English",
    badge: "New",
    badgeColor: "bg-chart-4/15 text-chart-4",
    level: "All Levels",
  },
  {
    id: 4,
    title: "Computer Science & Coding",
    subtitle: "Python, Algorithms & Web Development",
    teacher: "Mr. Alex Nguyen",
    rating: 4.7,
    students: 1890,
    duration: "60 hours",
    price: 69,
    image: "/images/courses/computing.jpg",
    category: "Computing",
    badge: "Popular",
    badgeColor: "bg-chart-3/15 text-chart-3",
    level: "Beginner",
    locked: true,
  },
  {
    id: 5,
    title: "World History",
    subtitle: "Ancient Civilizations to Modern Era",
    teacher: "Dr. Maria Torres",
    rating: 4.8,
    students: 1540,
    duration: "40 hours",
    price: 45,
    image: "/images/courses/history.jpg",
    category: "History",
    badge: "",
    badgeColor: "",
    level: "Intermediate",
  },
  {
    id: 6,
    title: "Physics Mastery",
    subtitle: "Mechanics, Waves, Electricity & More",
    teacher: "Prof. David Kim",
    rating: 4.9,
    students: 2234,
    duration: "55 hours",
    price: 59,
    image: "/images/courses/physics.jpg",
    category: "Physics",
    badge: "Bestseller",
    badgeColor: "bg-accent text-accent-foreground",
    level: "Advanced",
    locked: true,
  },
]

export function CoursesSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered =
    activeCategory === "All" ? courses : courses.filter((c) => c.category === activeCategory)

  return (
    <section id="courses" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-primary font-bold text-sm uppercase tracking-widest">Our Curriculum</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight text-balance">
              Explore Popular Courses
            </h2>
          </div>
          <Button variant="outline" asChild className="self-start sm:self-auto font-semibold">
            <Link href="/signup">View All Courses</Link>
          </Button>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {course.locked && (
                  <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                    <div className="bg-background/90 rounded-xl px-4 py-2 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-foreground" />
                      <span className="text-sm font-bold text-foreground">Premium</span>
                    </div>
                  </div>
                )}
                {course.badge && (
                  <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold ${course.badgeColor}`}>
                    {course.badge}
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-background/90 rounded-full px-2.5 py-1 text-xs font-semibold text-foreground">
                  {course.level}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{course.subtitle}</p>
                </div>

                <p className="text-sm text-muted-foreground">by {course.teacher}</p>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3.5 h-3.5",
                          i < Math.floor(course.rating)
                            ? "fill-accent text-accent"
                            : "fill-muted text-muted"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-foreground">{course.rating}</span>
                  <span className="text-xs text-muted-foreground">({course.students.toLocaleString()})</span>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {course.students.toLocaleString()} students
                  </span>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-1 border-t border-border">
                  <div>
                    <span className="text-xl font-extrabold text-foreground">${course.price}</span>
                    <span className="text-xs text-muted-foreground ml-1">/month</span>
                  </div>
                  <Button size="sm" asChild className="font-semibold">
                    <Link href={course.locked ? "/signup" : `/student/course?id=${course.id}`}>
                      {course.locked ? "Enroll Now" : "View Course"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
