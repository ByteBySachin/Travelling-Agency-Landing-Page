import { motion } from 'framer-motion'

function CTA() {
  return (
    <section className="px-4 pb-20 pt-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-6xl flex-col items-center rounded-2xl bg-gradient-to-r from-orange-400 via-pink-400 to-cyan-400 px-6 py-14 text-center shadow-xl shadow-cyan-500/25"
      >
        <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
          Plan Your Next Trip Today
        </h2>
        <button
          type="button"
          className="mt-6 rounded-2xl bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Get Started
        </button>
      </motion.div>
    </section>
  )
}

export default CTA
