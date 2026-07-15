import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getLaptop, rentLaptop } from './api'
import './RentLaptop.css'

function RentLaptop() {
  const { laptopId } = useParams()
  const navigate = useNavigate()
  const [laptop, setLaptop] = useState(null)
  const [renterName, setRenterName] = useState('')
  const [renterEmail, setRenterEmail] = useState('')
  const [renterPhone, setRenterPhone] = useState('')
  const [renterAddress, setRenterAddress] = useState('')
  const [rentalDays, setRentalDays] = useState(1)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const fetchLaptop = () => {
    setLoading(true)
    setError(null)
    getLaptop(laptopId)
      .then((res) => {
        setLaptop(res.data)
        if (!res.data.is_available) {
          setError('This laptop is already rented.')
        }
      })
      .catch((err) => setError(err.response?.data?.detail || err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchLaptop()
  }, [laptopId])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!renterName.trim() || !renterEmail.trim() || !renterPhone.trim() || !renterAddress.trim()) return
    setSubmitting(true)
    setError(null)
    rentLaptop(parseInt(laptopId), renterName.trim(), renterEmail.trim(), renterPhone.trim(), renterAddress.trim(), rentalDays)
      .then((res) => {
        setSuccess(`Successfully rented to ${renterName} for ₹${res.data.total_price}!`)
        setTimeout(() => navigate('/'), 3000)
      })
      .catch((err) => setError(err.response?.data?.detail || err.message))
      .finally(() => setSubmitting(false))
  }

  if (loading) return <div className="loading-state">Loading laptop details...</div>

  if (error && !laptop)
    return (
      <div className="error-state">
        <p>{error}</p>
        <Link to="/" className="btn-primary">Back to Browse</Link>
      </div>
    )

  if (success)
    return (
      <div className="rent-form-container">
        <div className="success-state">
          <h2>✅ {success}</h2>
          <p>Redirecting back to browse...</p>
        </div>
      </div>
    )

  const totalPrice = laptop ? laptop.price_per_day * rentalDays : 0

  return (
    <div className="rent-form-container">
      <Link to="/" className="back-link">← Back to Browse</Link>
      <h1>Rent Laptop</h1>
      {error && <div className="inline-error">{error}</div>}
      <div className="rent-form-card">
        <div className="laptop-summary">
          <img
            src={laptop?.image_url || 'https://picsum.photos/seed/default/400/300'}
            alt={`${laptop?.brand} ${laptop?.model}`}
            onError={(e) => { e.target.src = 'https://picsum.photos/seed/fallback/400/300' }}
          />
          <div className="laptop-summary-info">
            <h2>{laptop?.brand} {laptop?.model}</h2>
            <p><strong>Processor:</strong> {laptop?.processor}</p>
            <p><strong>RAM:</strong> {laptop?.ram_gb}GB</p>
            <p><strong>Storage:</strong> {laptop?.storage}</p>
            <p><strong>Rental Rate:</strong> <span className="price-highlight">₹{laptop?.price_per_day}/day</span></p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rent-form">
          <h2>Your Details</h2>
          <label htmlFor="renterName">Full Name *</label>
          <input id="renterName" type="text" placeholder="Enter your full name" value={renterName} onChange={(e) => setRenterName(e.target.value)} required disabled={submitting} />

          <label htmlFor="renterEmail">Email Address *</label>
          <input id="renterEmail" type="email" placeholder="Enter your email" value={renterEmail} onChange={(e) => setRenterEmail(e.target.value)} required disabled={submitting} />

          <label htmlFor="renterPhone">Phone Number *</label>
          <input id="renterPhone" type="tel" placeholder="Enter your phone number" value={renterPhone} onChange={(e) => setRenterPhone(e.target.value)} required disabled={submitting} />

          <label htmlFor="renterAddress">Address *</label>
          <textarea id="renterAddress" placeholder="Enter your full address" value={renterAddress} onChange={(e) => setRenterAddress(e.target.value)} required disabled={submitting} rows="2" />

          <h2>Rental Duration</h2>
          <label htmlFor="rentalDays">Number of Days</label>
          <input id="rentalDays" type="number" min="1" max="30" value={rentalDays} onChange={(e) => setRentalDays(parseInt(e.target.value) || 1)} required disabled={submitting} />
          <p className="total-display">Total: <strong>₹{totalPrice}</strong> ({laptop?.price_per_day} × {rentalDays} days)</p>

          <button type="submit" className="btn-primary" disabled={submitting || !renterName.trim() || !renterEmail.trim() || !renterPhone.trim() || !renterAddress.trim()}>
            {submitting ? 'Renting...' : `Confirm Rental - ₹${totalPrice}`}
          </button>
        </form>
      </div>
    </div>
  )
}

export default RentLaptop
