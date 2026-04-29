import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Destinations from '../components/Destinations'
import Experiences from '../components/Experiences'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

function HomePage() {
  return (
    <div className="bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <Navbar />
      <Hero />
      <main>
        <Destinations />
        <Experiences />
        <Gallery />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
