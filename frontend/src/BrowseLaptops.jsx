import { useState, useEffect } from 'react'
import LaptopCard from './LaptopCard'
import { getLaptops } from './api'
import './BrowseLaptops.css'

function BrowseLaptops() {
  const [laptops, setLaptops] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // 'all' | 'available' | 'rented'

  const fetchLaptops = () => {
    setLoading(true)
    setError(null)
    const availableParam = filter === 'all' ? undefined : filter === 'available'
    getLaptops(availableParam)
      .then((res) => setLaptops(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchLaptops()
  }, [filter])

  if (loading) return <div className="loading-state">Loading laptops...</div>

  if (error)
    return (
      <div className="error-state">
        <p>Failed to load laptops: {error}</p>
        <button className="btn-primary" onClick={fetchLaptops}>Retry</button>
      </div>
    )

  return (
    <div>
      <div className="browse-header">
        <h1>Available Laptops</h1>
        <div className="filter-tabs">
          {['all', 'available', 'rented'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {laptops.length === 0 ? (
        <div className="empty-state">No laptops found matching the filter.</div>
      ) : (
        <div className="laptop-grid">
          {laptops.map((laptop) => (
            <LaptopCard key={laptop.id} laptop={laptop} />
          ))}
        </div>
      )}
    </div>
  )
}

export default BrowseLaptops
