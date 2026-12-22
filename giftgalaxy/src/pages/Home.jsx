import Hero from '../sections/Hero'
import OccasionSection from '../sections/OccasionSection'
import FeaturedGifts from '../sections/FeaturedGifts'
import HowItWorks from '../sections/HowItWorks'
import WhyGiftGalaxy from '../sections/WhyGiftGalaxy'
import Newsletter from '../sections/Newsletter'

const Home = () => {
  return (
    <main className="min-h-screen bg-[#FFF8F3]">
      <Hero />
      <OccasionSection />
      <FeaturedGifts />
      <HowItWorks />
      <WhyGiftGalaxy />
      <Newsletter />
    </main>
  )
}

export default Home
