import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getLaptop } from './api'

export default function LaptopDetails() {
  const { id } = useParams()
  const [laptop, setLaptop] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getLaptop(id).then((r) => setLaptop(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>
  if (!laptop) return <div className="text-center py-12 text-red-500">Laptop not found</div>

  const specs = [
    ['Brand', laptop.brand],
    ['Model', laptop.model],
    ['Category', laptop.category],
    ['Processor', laptop.processor],
    ['RAM', `${laptop.ram_gb} GB`],
    ['Storage', laptop.storage],
    ['Display', laptop.display || 'N/A'],
    ['Graphics', laptop.graphics || 'N/A'],
    ['Operating System', laptop.os || 'N/A'],
    ['Weight', laptop.weight_kg ? `${laptop.weight_kg} kg` : 'N/A'],
    ['Rate', `₹${laptop.price_per_day}/day`],
    ['Status', laptop.is_available ? 'Available' : 'Rented'],
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/browse" className="text-indigo-600 hover:underline text-sm mb-4 inline-block">← Back to Browse</Link>
      <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-100">
        <div className="md:flex">
          <div className="md:w-5/12">
            <img src={laptop.image_url} alt={laptop.model} className="w-full h-80 object-cover" />
          </div>
          <div className="p-6 md:w-7/12">
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{laptop.category}</span>
            <h1 className="text-3xl font-extrabold text-gray-800 mt-2">{laptop.brand} {laptop.model}</h1>
            <p className="text-gray-500 mt-3 leading-relaxed">{laptop.description || 'No description available.'}</p>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
              {specs.map(([label, val]) => (
                <div key={label} className="flex flex-col py-1.5 border-b border-gray-100">
                  <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
                  <span className={`font-semibold text-sm ${label === 'Rate' ? 'text-green-600 text-lg' : label === 'Status' ? (laptop.is_available ? 'text-green-600' : 'text-red-600') : 'text-gray-800'}`}>{val}</span>
                </div>
              ))}
            </div>

            {laptop.is_available && (
              <Link to={`/rent/${laptop.id}`} className="mt-6 block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-lg transition text-lg shadow-lg shadow-indigo-200">
                Rent Now — ₹{laptop.price_per_day}/day
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
