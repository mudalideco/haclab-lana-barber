import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { CelebrityClientele } from '@/components/sections/CelebrityClientele'
import { Services } from '@/components/sections/Services'
import { Gallery } from '@/components/sections/Gallery'
import { Experience } from '@/components/sections/Experience'
import { About } from '@/components/sections/About'
import { StatsBar } from '@/components/sections/StatsBar'
import { Testimonials } from '@/components/sections/Testimonials'
import { Process } from '@/components/sections/Process'
import { KidsCorner } from '@/components/sections/KidsCorner'
import { Location } from '@/components/sections/Location'
import { FAQ } from '@/components/sections/FAQ'
import { PressMedia } from '@/components/sections/PressMedia'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="flex-1">
      <Header />
      <Hero />
      <TrustStrip />
      <CelebrityClientele />
      <Services />
      <Gallery />
      <Experience />
      <About />
      <StatsBar />
      <Testimonials />
      <Process />
      <KidsCorner />
      <Location />
      <FAQ />
      <PressMedia />
      <FinalCTA />
      <Footer />
    </main>
  )
}
