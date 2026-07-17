import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getLaptops } from './api'

export default function Home() {
  const [laptops, setLaptops] = useState([])
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getLaptops().then((r) => setLaptops(r.data)).catch(() => {})
  }, [])

  const featured = laptops.filter((l) => l.is_available).slice(0, 4)
  const categories = ['Gaming', 'Business', 'Student', 'Creative', 'Ultrabook']

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/browse?search=${encodeURIComponent(search)}`)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Rent Premium Laptops Instantly
        </h1>
        <p className="text-lg text-indigo-100 max-w-xl mx-auto mb-8">
          Affordable daily rentals. Gaming, Business, Student — we have it all. No deposits, no hassle.
        </p>
        <form onSubmit={handleSearch} className="max-w-md mx-auto flex">
          <input
            type="text"
            placeholder="Search laptops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
          />
          <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-r-lg font-semibold transition">
            🔍
          </button>
        </form>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/browse?category=${cat}`}
              className="bg-white rounded-xl shadow p-6 text-center hover:shadow-md hover:-translate-y-1 transition border border-gray-100"
            >
              <div className="text-3xl mb-2">
                {cat === 'Gaming' ? '🎮' : cat === 'Business' ? '💼' : cat === 'Student' ? '🎓' : cat === 'Creative' ? '🎨' : '⚡'}
              </div>
              <div className="font-semibold text-gray-700">{cat}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Laptops</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((l) => (
            <Link
              key={l.id}
              to={`/laptops/${l.id}`}
              className="bg-white rounded-xl shadow overflow-hidden hover:shadow-md hover:-translate-y-1 transition border border-gray-100"
            >
              <img src={l.image_url} alt={l.model} className="w-full h-44 object-cover" />
              <div className="p-4">
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{l.category}</span>
                <h3 className="font-bold text-gray-800 mt-1">{l.brand} {l.model}</h3>
                <p className="text-sm text-gray-500 mt-1">{l.processor} · {l.ram_gb}GB · {l.storage}</p>
                <p className="text-lg font-bold text-green-600 mt-2">₹{l.price_per_day}<span className="text-sm font-normal text-gray-500">/day</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Offers */}
      <section className="bg-indigo-50 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Latest Offers</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Student Discount', desc: 'Flat 20% off on all Student category laptops', icon: '🎓' },
              { title: 'Weekend Special', desc: 'Rent 2 days, get 1 day free on weekends', icon: '🎉' },
              { title: 'Bulk Rental', desc: 'Rent 5+ laptops & get 15% off total bill', icon: '📦' },
            ].map((offer, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-6 border border-indigo-100">
                <div className="text-4xl mb-3">{offer.icon}</div>
                <h3 className="font-bold text-gray-800">{offer.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-8 px-4 text-center text-sm">
        &copy; 2026 LaptopRent. Built with React + FastAPI + PostgreSQL. Free & Open Source.
      </footer>
    </div>
  )
}
