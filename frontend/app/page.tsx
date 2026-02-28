import { LandingNavbar } from "@/components/lms/landing-navbar"
import { Hero } from "@/components/lms/hero"
import { FeaturesSection } from "@/components/lms/features-section"
import { CoursesSection } from "@/components/lms/courses-section"
import { HowItWorks } from "@/components/lms/how-it-works"
import { TestimonialsSection } from "@/components/lms/testimonials-section"
import { PricingSection } from "@/components/lms/pricing-section"
import { LandingFooter } from "@/components/lms/landing-footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />
      <main>
        <Hero />
        <FeaturesSection />
        <CoursesSection />
        <HowItWorks />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <LandingFooter />
    </div>
  )
}
