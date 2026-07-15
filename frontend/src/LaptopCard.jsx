import { Link } from 'react-router-dom'
import './LaptopCard.css'

function LaptopCard({ laptop }) {
  return (
    <div className="laptop-card">
      <div className="laptop-card-image">
        <img
          src={laptop.image_url || 'https://picsum.photos/seed/default/400/300'}
          alt={`${laptop.brand} ${laptop.model}`}
          onError={(e) => {
            e.target.src = 'https://picsum.photos/seed/fallback/400/300'
          }}
        />
        <span className={`availability-badge ${laptop.is_available ? 'available' : 'rented'}`}>
          {laptop.is_available ? 'Available' : 'Rented'}
        </span>
      </div>
      <div className="laptop-card-body">
        <h3>{laptop.brand} {laptop.model}</h3>
        <div className="laptop-specs">
          <span className="spec">{laptop.processor}</span>
          <span className="spec">{laptop.ram_gb}GB RAM</span>
          <span className="spec">{laptop.storage}</span>
        </div>
        <p className="price-info">💰 ₹{laptop.price_per_day}/day</p>
        {!laptop.is_available && laptop.current_renter && (
          <p className="renter-info">👤 Rented by: <strong>{laptop.current_renter}</strong></p>
        )}
        {laptop.is_available && (
          <Link to={`/rent/${laptop.id}`} className="btn-primary rent-btn">
            Rent Now - ₹{laptop.price_per_day}/day
          </Link>
        )}
      </div>
    </div>
  )
}

export default LaptopCard
