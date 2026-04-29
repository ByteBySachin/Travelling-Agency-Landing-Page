import { Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import MotionReveal from './MotionReveal'
import SafeImage from './SafeImage'
import { testimonials } from '../data/content'
import 'swiper/css'
import 'swiper/css/pagination'

function Testimonials() {
  return (
    <section id="testimonials" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="section-label">Traveler Reviews</p>
          <h2 className="section-title">Loved by explorers across India</h2>
        </MotionReveal>

        <div className="mt-10 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50 p-5 ring-1 ring-slate-200/70 dark:from-slate-900 dark:to-slate-800 dark:ring-slate-700 sm:p-8">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 } }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <article className="h-full rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-700">
                  <div className="mb-4 flex gap-4">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-300">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <div className="mb-4 flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={`${item.name}-${idx}`} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.review}
                  </p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
