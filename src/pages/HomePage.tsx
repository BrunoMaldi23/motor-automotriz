import { Header } from "../components/layout/Header"
import { FeaturesSection } from "../components/sections/FeaturesSection"
import { TrustSection } from "../components/sections/TrustSection"
import { CTASection } from "../components/sections/CTASection"

export function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-slate-950">
      <Header />
      <FeaturesSection />
      <TrustSection />
      <CTASection />
    </main>
  )
}
