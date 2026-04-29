import MotionReveal from './MotionReveal'
import SafeImage from './SafeImage'
import { galleryImages } from '../data/content'

function Gallery() {
  return (
    <section id="gallery" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="section-label">Image Gallery</p>
          <h2 className="section-title">A visual journey through India</h2>
        </MotionReveal>
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className={`group mb-4 overflow-hidden rounded-2xl ${index % 3 === 0 ? 'sm:mb-6' : ''}`}
            >
              <SafeImage
                src={image}
                alt="Travel moment in India"
                loading="lazy"
                className="w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
