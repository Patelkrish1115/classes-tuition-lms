const steps = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up for free in under 2 minutes. Choose your role as a student, teacher, or parent to get a personalised experience.",
  },
  {
    step: "02",
    title: "Browse & Enroll",
    description:
      "Explore our library of 500+ courses taught by expert teachers. Enroll in subjects you need to master.",
  },
  {
    step: "03",
    title: "Learn & Practice",
    description:
      "Watch video lessons, attend live classes, complete assignments, and get instant feedback on your progress.",
  },
  {
    step: "04",
    title: "Track & Excel",
    description:
      "Monitor your progress with detailed reports, earn certificates, and achieve the results you deserve.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary-foreground/70 font-bold text-sm uppercase tracking-widest">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-primary-foreground tracking-tight text-balance">
            Start Learning in 4 Easy Steps
          </h2>
          <p className="mt-4 text-primary-foreground/75 leading-relaxed">
            Getting started with EduFlow is fast, simple, and completely free. Your journey to excellence starts here.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(100%-8px)] w-full h-px bg-primary-foreground/20 z-0" />
              )}

              <div className="relative z-10 text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl font-extrabold text-primary-foreground">{step.step}</span>
                </div>
                <h3 className="font-bold text-primary-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
