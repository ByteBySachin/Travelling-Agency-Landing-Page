import { motion } from 'framer-motion'
import SafeImage from './SafeImage'

function DestinationCard({ destination, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-900/6 ring-1 ring-slate-200/70 transition dark:bg-slate-900 dark:ring-slate-800"
    >
      <div className="overflow-hidden">
        <SafeImage
          src={destination.image}
          alt={destination.title}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
          {destination.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {destination.description}
        </p>
      </div>
    </motion.article>
  )
}

export default DestinationCard
