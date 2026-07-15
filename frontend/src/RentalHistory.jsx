import { useState, useEffect } from 'react'
import { getRentals } from './api'
import './RentalHistory.css'

function RentalHistory() {
  const [rentals, setRentals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // 'all' | 'active'

  const fetchRentals = () => {
    setLoading(true)
    setError(null)
    getRentals(filter === 'active')
      .then((res) => setRentals(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchRentals()
  }, [filter])

  if (loading) return <div className="loading-state">Loading rental history...</div>

  if (error)
    return (
      <div className="error-state">
        <p>Failed to load history: {error}</p>
        <button className="btn-primary" onClick={fetchRentals}>Retry</button>
      </div>
    )

  return (
    <div>
      <div className="history-header">
        <h1>Rental History</h1>
        <div className="filter-tabs">
          {[
            { key: 'all', label: 'All' },
            { key: 'active', label: 'Active Only' },
          ].map((f) => (
            <button
              key={f.key}
              className={`filter-tab ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      {rentals.length === 0 ? (
        <div className="empty-state">No rental records found.</div>
      ) : (
        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Laptop</th>
                <th>Renter</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Days</th>
                <th>Total</th>
                <th>Rented At</th>
                <th>Returned At</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rentals.map((rental) => (
                <tr key={rental.id}>
                  <td>{rental.laptop?.brand} {rental.laptop?.model}</td>
                  <td>{rental.renter_name}</td>
                  <td>{rental.renter_email}</td>
                  <td>{rental.renter_phone}</td>
                  <td>{rental.rental_days}</td>
                  <td>₹{rental.total_price}</td>
                  <td>{new Date(rental.rented_at).toLocaleString()}</td>
                  <td>
                    {rental.returned_at
                      ? new Date(rental.returned_at).toLocaleString()
                      : '—'}
                  </td>
                  <td>
                    <span className={`status-badge ${rental.returned_at ? 'returned' : 'active'}`}>
                      {rental.returned_at ? 'Returned' : 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default RentalHistory
