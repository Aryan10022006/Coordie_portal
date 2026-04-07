import { HeroSection } from "../components/hero-section"
import { WhyTechfestSection } from "../components/why-techfest-section"
import { CTASection } from "../components/cta-section"
import { VerticalsSection } from "../components/verticals-section"
import { Footer } from "../components/footer"

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <HeroSection />
      {/* <WhyTechfestSection />
      <CTASection />
      <VerticalsSection /> */}
      <Footer />
    </main>
  )
}