import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Amara Osei",
    role: "A-Level Student",
    avatar: "AO",
    avatarColor: "bg-primary",
    rating: 5,
    text: "EduFlow completely transformed my approach to studying. The live classes are engaging, the teachers are incredibly knowledgeable, and I went from a C to an A* in Mathematics!",
  },
  {
    name: "James Whitmore",
    role: "Parent of 2 Students",
    avatar: "JW",
    avatarColor: "bg-accent",
    rating: 5,
    text: "As a parent, I love the transparency. I can track my children's progress in real-time, see their assignments, and communicate with teachers. It's given me complete peace of mind.",
  },
  {
    name: "Priya Nair",
    role: "GCSE Student",
    avatar: "PN",
    avatarColor: "bg-chart-3",
    rating: 5,
    text: "The video lessons are so clear and well-structured. I can rewatch difficult topics as many times as I need. My confidence in Science has improved massively since joining EduFlow.",
  },
  {
    name: "Mr. David Obi",
    role: "Maths Teacher",
    avatar: "DO",
    avatarColor: "bg-chart-4",
    rating: 5,
    text: "The teacher dashboard is a game-changer. I can manage all my classes, set assignments, track student progress, and communicate with parents effortlessly. Highly recommend!",
  },
  {
    name: "Sofia Reyes",
    role: "University Prep Student",
    avatar: "SR",
    avatarColor: "bg-chart-5",
    rating: 5,
    text: "The 1-on-1 tutoring sessions in the Premium plan are absolutely worth it. My tutor created a personalised study plan that helped me achieve the grades I needed for my university application.",
  },
  {
    name: "Liam Foster",
    role: "O-Level Student",
    avatar: "LF",
    avatarColor: "bg-primary",
    rating: 5,
    text: "I struggled with English Literature for years. The EduFlow teachers broke it down in a way that finally made sense to me. I scored top marks in my recent exam!",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Student Stories</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight text-balance">
            What Our Students Say
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Join thousands of students and teachers who have transformed their learning journey with EduFlow.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:shadow-md transition-shadow"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 fill-primary/10" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{`"${t.text}"`}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
