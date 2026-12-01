import './ShopByOccasion.css'

const occasions = [
  { name: 'Night Out', prompt: 'Style me for a night out', art: 'night-out' },
  { name: 'Date', prompt: 'Style me for a date', art: 'date' },
  { name: 'Casual', prompt: 'Style me for a casual day', art: 'casual' },
  { name: 'Work', prompt: 'Style me for work', art: 'work' },
  { name: 'Travel', prompt: 'Style me for travel', art: 'travel' },
  { name: 'Concert', prompt: 'Style me for a concert', art: 'concert' },
  { name: 'Brunch', prompt: 'Style me for brunch', art: 'brunch' },
]

function ShopByOccasion({ onSelectPrompt }) {
  return (
    <section
      className="shop-by-occasion"
      aria-labelledby="shop-by-occasion-title"
    >
      <div className="shop-by-occasion-heading">
        <p className="shop-by-occasion-eyebrow">DRESS FOR THE MOMENT</p>
        <h2 id="shop-by-occasion-title">Shop by occasion</h2>
        <p className="shop-by-occasion-intro">
          Find your feeling, then we’ll find your look.
        </p>
      </div>

      <div className="occasion-grid">
        {occasions.map((occasion, index) => (
          <button
            className="occasion-card"
            key={occasion.name}
            type="button"
            aria-label={`Choose ${occasion.name}: ${occasion.prompt}`}
            onClick={() => onSelectPrompt(occasion.prompt)}
          >
            <span
              className={`occasion-art occasion-art--${occasion.art}`}
              aria-hidden="true"
            />
            <span className="occasion-card-index" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="occasion-card-title">{occasion.name}</span>
            <span className="occasion-card-action" aria-hidden="true">
              EXPLORE <span>&rarr;</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ShopByOccasion
