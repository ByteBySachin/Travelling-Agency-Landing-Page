import DestinationCard from './DestinationCard'
import MotionReveal from './MotionReveal'
import { destinations } from '../data/content'

function Destinations() {
  return (
    <section id="destinations" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="section-label">Top Destinations</p>
          <h2 className="section-title">Iconic places waiting to be explored</h2>
        </MotionReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.title}
              destination={destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Destinations
