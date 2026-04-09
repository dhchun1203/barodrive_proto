import { ChatSection } from './sections/ChatSection'
import { FeatureSection } from './sections/FeatureSection'
import { FloatingCTA } from './sections/FloatingCTA'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { HeroFixedBackground } from './sections/HeroFixedBackground'
import { PromiseFixedBackground } from './sections/PromiseFixedBackground'
import { HeroSection } from './sections/HeroSection'
import { PromiseSection } from './sections/PromiseSection'
import { ReviewSection } from './sections/ReviewSection'

function App() {
  return (
    <div className="relative min-h-svh w-full bg-neutral-50 text-neutral-900 antialiased">
      <HeroFixedBackground />
      <PromiseFixedBackground />
      <Header />
      <main className="relative z-[2] w-full min-w-0">
        <HeroSection />
        <ChatSection />
        <PromiseSection />
        <FeatureSection />
        <ReviewSection />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}

export default App
