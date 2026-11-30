import { useRef } from 'react'
import './FeaturedLooks.css'

const featuredLooks = [
  {
    name: 'The Soft Tailoring Edit',
    category: 'MODERN CLASSIC',
    detail: 'Polished layers for wherever the day takes you.',
    imageLabel: 'Soft tailoring look',
    imageClass: 'featured-look-image--tailoring',
  },
  {
    name: 'After Hours in Bloom',
    category: 'EVENING',
    detail: 'A romantic silhouette with a little drama.',
    imageLabel: 'Romantic evening look',
    imageClass: 'featured-look-image--evening',
  },
  {
    name: 'Off-Duty, Elevated',
    category: 'WEEKEND',
    detail: 'Easy essentials, styled with intention.',
    imageLabel: 'Elevated weekend look',
    imageClass: 'featured-look-image--weekend',
  },
  {
    name: 'The Artful Occasion',
    category: 'STATEMENT',
    detail: 'A considered look made to be remembered.',
    imageLabel: 'Statement occasion look',
    imageClass: 'featured-look-image--occasion',
  },
]

function FeaturedLooks() {
  const trackRef = useRef(null)

  function moveCarousel(direction) {
    const track = trackRef.current
    const firstCard = track?.firstElementChild

    if (!track || !firstCard) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    })
  }

  return (
    <section className="featured-looks" aria-labelledby="featured-looks-title">
      <div className="featured-looks-heading">
        <div>
          <p className="featured-looks-eyebrow">A LITTLE STYLE INSPIRATION</p>
          <h2 id="featured-looks-title">Featured looks</h2>
        </div>
        <div className="featured-looks-controls" aria-label="Carousel controls">
          <button
            type="button"
            className="featured-looks-control"
            aria-label="Previous looks"
            onClick={() => moveCarousel(-1)}
          >
            <span aria-hidden="true">&larr;</span>
          </button>
          <button
            type="button"
            className="featured-looks-control"
            aria-label="Next looks"
            onClick={() => moveCarousel(1)}
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>

      <div className="featured-looks-track" ref={trackRef}>
        {featuredLooks.map((look, index) => (
          <article className="featured-look-card" key={look.name}>
            <div
              className={`featured-look-image ${look.imageClass}`}
              role="img"
              aria-label={`${look.imageLabel} placeholder`}
            >
              <span className="featured-look-placeholder">IMAGE PLACEHOLDER</span>
              <span className="featured-look-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="featured-look-copy">
              <p className="featured-look-category">{look.category}</p>
              <h3>{look.name}</h3>
              <p className="featured-look-detail">{look.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeaturedLooks
