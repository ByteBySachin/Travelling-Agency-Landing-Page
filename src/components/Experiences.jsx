import MotionReveal from './MotionReveal'
import { experiences } from '../data/content'

function Experiences() {
  return (
    <section id="experiences" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="section-label">Featured Experiences</p>
          <h2 className="section-title">Travel stories made for every kind of explorer</h2>
        </MotionReveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((item, idx) => (
            <MotionReveal
              key={item.title}
              delay={idx * 0.08}
              className="rounded-2xl bg-gradient-to-br from-orange-50 via-white to-cyan-50 p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-200/70 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 dark:ring-slate-700"
            >
              <item.icon className="h-8 w-8 text-indigo-500 dark:text-cyan-300" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experiences
