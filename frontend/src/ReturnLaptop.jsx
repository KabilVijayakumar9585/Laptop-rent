import { useState, useEffect } from 'react'
import { getRentals, returnLaptop } from './api'
import './ReturnLaptop.css'

function ReturnLaptop() {
  const [rentals, setRentals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [returning, setReturning] = useState(null)

  const fetchRentals = () => {
    setLoading(true)
    setError(null)
    getRentals(true)
      .then((res) => setRentals(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchRentals()
  }, [])

  const handleReturn = (rentalId) => {
    setReturning(rentalId)
    returnLaptop(rentalId)
      .then(() => fetchRentals())
      .catch((err) => setError(err.response?.data?.detail || err.message))
      .finally(() => setReturning(null))
  }

  if (loading) return <div className="loading-state">Loading active rentals...</div>

  if (error)
    return (
      <div className="error-state">
        <p>Failed to load rentals: {error}</p>
        <button className="btn-primary" onClick={fetchRentals}>Retry</button>
      </div>
    )

  return (
    <div>
      <h1>Return a Laptop</h1>
      {rentals.length === 0 ? (
        <div className="empty-state">No active rentals. All laptops are available!</div>
      ) : (
        <div className="return-list">
          {rentals.map((rental) => (
            <div key={rental.id} className="return-card">
              <div className="return-card-info">
                <h3>{rental.laptop?.brand} {rental.laptop?.model}</h3>
                <p><strong>Rented by:</strong> {rental.renter_name}</p>
                <p><strong>Email:</strong> {rental.renter_email} | <strong>Phone:</strong> {rental.renter_phone}</p>
                <p><strong>Address:</strong> {rental.renter_address}</p>
                <p><strong>Duration:</strong> {rental.rental_days} day(s) | <strong>Rate:</strong> ₹{rental.laptop?.price_per_day}/day | <strong>Total Paid:</strong> ₹{rental.total_price}</p>
                <p><strong>Rented at:</strong> {new Date(rental.rented_at).toLocaleString()}</p>
              </div>
              <button
                className="btn-danger"
                onClick={() => handleReturn(rental.id)}
                disabled={returning === rental.id}
              >
                {returning === rental.id ? 'Returning...' : 'Return Laptop'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReturnLaptop
