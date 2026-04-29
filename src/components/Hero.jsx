import { motion } from 'framer-motion'
import SafeImage from './SafeImage'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-14 pt-32 sm:px-6"
    >
      <SafeImage
        src="https://images.pexels.com/photos/14897206/pexels-photo-14897206.jpeg"
        alt="Mountain view in India"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-900/35 to-indigo-800/45" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative mx-auto w-full max-w-6xl"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-200/90">
          Curated India Experiences
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-7xl">
          Explore Incredible India
        </h1>
        <p className="mt-5 max-w-2xl text-base text-slate-200 sm:text-lg">
          Discover hidden gems, culture, and unforgettable journeys
        </p>
        <button
          type="button"
          onClick={() =>
            document
              .getElementById('destinations')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="mt-9 rounded-2xl bg-gradient-to-r from-orange-400 to-cyan-400 px-7 py-3 text-sm font-semibold text-slate-900 shadow-xl shadow-cyan-400/25 transition hover:-translate-y-0.5 hover:shadow-cyan-300/40"
        >
          Start Exploring
        </button>
      </motion.div>
    </section>
  )
}

export default Hero
