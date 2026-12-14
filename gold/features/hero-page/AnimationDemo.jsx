import NavBar from '../../components/public-view/NavBar'
import SpaceBackground from '../../components/public-view/SpaceBackground'
import Footer from '../../components/public-view/Footer'

import HeroSection from './sections/HeroSection'
import WhatWeOffer from './sections/WhatWeOffer'
import WhyChooseUs from './sections/WhyChooseUs'
import WhatToExpect from './sections/WhatToExpect'
import FAQ from './sections/FAQ'

export default function AnimationDemo() {
  return (
    <>
      <SpaceBackground particleCount={180} />

      <main className="goldroad-landing-content">
        <NavBar />

        <HeroSection />

        <WhatWeOffer />

        <WhyChooseUs />

        <WhatToExpect />

        <FAQ />

        <Footer />
      </main>

      <style>{`
        .goldroad-landing-content {
          position: relative;
          z-index: 1;
          width: 100%;
          min-height: 100vh;
        }
      `}</style>
    </>
  )
}