import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getLaptops } from './api'

export default function BrowseLaptops() {
  const [laptops, setLaptops] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [brand, setBrand] = useState('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')

  const brands = [...new Set(laptops.map((l) => l.brand))].sort()
  const categories = ['Gaming', 'Business', 'Student', 'Creative', 'Ultrabook']

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (search) params.search = search
    if (category) params.category = category
    if (brand) params.brand = brand
    if (priceMin) params.price_min = priceMin
    if (priceMax) params.price_max = priceMax
    getLaptops(params)
      .then((r) => setLaptops(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [search, category, brand, priceMin, priceMax])

  const clearFilters = () => { setSearch(''); setCategory(''); setBrand(''); setPriceMin(''); setPriceMax(''); setSearchParams({}) }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Browse Laptops</h1>
      <p className="text-gray-500 mb-6">40 laptops across 5 categories with accurate real-world specifications.</p>

      <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-wrap gap-3 items-center border">
        <input type="text" placeholder="🔍 Search brand or model..." value={search} onChange={(e) => setSearch(e.target.value)} className="border rounded-lg px-3 py-2 text-sm flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="">All Categories</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="">All Brands</option>{brands.map((b) => <option key={b}>{b}</option>)}</select>
        <input type="number" placeholder="Min ₹" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className="border rounded-lg px-3 py-2 text-sm w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        <input type="number" placeholder="Max ₹" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className="border rounded-lg px-3 py-2 text-sm w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-700 font-medium">Clear All</button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : laptops.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No laptops found.</div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{laptops.length} laptop{laptops.length !== 1 ? 's' : ''} found</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {laptops.map((l) => (
              <Link key={l.id} to={`/laptops/${l.id}`} className="bg-white rounded-xl shadow overflow-hidden hover:shadow-md hover:-translate-y-1 transition border">
                <div className="relative">
                  <img src={l.image_url} alt={l.model} className="w-full h-44 object-cover" />
                  <span className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded ${l.is_available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>{l.is_available ? 'Available' : 'Rented'}</span>
                </div>
                <div className="p-4">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{l.category}</span>
                  <h3 className="font-bold text-gray-800 mt-1 leading-tight">{l.brand} {l.model}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{l.processor.substring(0, 40)}...</p>
                  <p className="text-xs text-gray-500">{l.ram_gb}GB · {l.storage} · {l.display ? l.display.substring(0, 15) + '...' : ''}</p>
                  <p className="text-lg font-bold text-green-600 mt-2">₹{l.price_per_day}<span className="text-sm font-normal text-gray-500">/day</span></p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
