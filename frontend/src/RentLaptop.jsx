import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getLaptop, rentLaptop } from './api'

export default function RentLaptop() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [laptop, setLaptop] = useState(null)
  const [form, setForm] = useState({
    customer_name: '', email: '', phone: '', id_proof: 'Aadhaar', id_proof_number: '',
    purpose: 'Work', organization: '', rental_date: new Date().toISOString().split('T')[0], rental_days: 1,
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getLaptop(id).then((r) => {
      setLaptop(r.data)
      if (!r.data.is_available) setError('This laptop is already rented.')
    }).catch(() => setError('Failed to load laptop.')).finally(() => setLoading(false))
  }, [id])

  const total = laptop ? laptop.price_per_day * (form.rental_days || 1) : 0

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.customer_name || !form.email || !form.phone || !form.id_proof_number || !form.purpose) return
    setSubmitting(true)
    setError('')
    rentLaptop({ laptop_id: parseInt(id), ...form, rental_days: parseInt(form.rental_days) })
      .then(() => navigate('/history'))
      .catch((err) => setError(err.response?.data?.detail || 'Booking failed'))
      .finally(() => setSubmitting(false))
  }

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>
  if (!laptop) return <div className="text-center py-12 text-red-500">Laptop not found</div>

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link to={`/laptops/${id}`} className="text-indigo-600 hover:underline text-sm mb-4 inline-block">← Back</Link>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Rent Laptop</h1>
      {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <div className="bg-white rounded-xl shadow p-4 mb-6 border border-gray-100 flex gap-4 items-center">
        <img src={laptop.image_url} alt={laptop.model} className="w-24 h-24 rounded-lg object-cover" />
        <div>
          <h3 className="font-bold text-gray-800">{laptop.brand} {laptop.model}</h3>
          <p className="text-xs text-gray-500">{laptop.processor} · {laptop.ram_gb}GB · {laptop.storage}</p>
          <p className="text-green-600 font-bold text-lg">₹{laptop.price_per_day}<span className="text-sm text-gray-500">/day</span></p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 border border-gray-100 space-y-4">
        <h2 className="font-bold text-lg border-b pb-2">Customer Information</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label><input required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="John Doe" value={form.customer_name} onChange={(e) => update('customer_name', e.target.value)} /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label><input type="email" required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="john@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Phone *</label><input type="tel" required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="9876543210" value={form.phone} onChange={(e) => update('phone', e.target.value)} /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">ID Proof Type *</label><select className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.id_proof} onChange={(e) => update('id_proof', e.target.value)}><option>Aadhaar</option><option>PAN Card</option><option>Driving License</option><option>Voter ID</option><option>Passport</option></select></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">ID Proof Number *</label><input required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="XXXX-XXXX-XXXX" value={form.id_proof_number} onChange={(e) => update('id_proof_number', e.target.value)} /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Purpose *</label><select className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.purpose} onChange={(e) => update('purpose', e.target.value)}><option>Work</option><option>Study</option><option>Gaming</option><option>Travel</option><option>Event</option><option>Other</option></select></div>
          <div className="sm:col-span-2"><label className="block text-sm font-semibold text-gray-700 mb-1">Company / College (Optional)</label><input className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Organization name" value={form.organization} onChange={(e) => update('organization', e.target.value)} /></div>
        </div>
        <h2 className="font-bold text-lg border-b pt-2 pb-2">Rental Details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Rental Date *</label><input type="date" required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.rental_date} onChange={(e) => update('rental_date', e.target.value)} /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Number of Days *</label><input type="number" min="1" max="30" required className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.rental_days} onChange={(e) => update('rental_days', parseInt(e.target.value) || 1)} /></div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Total Amount</p>
          <p className="text-3xl font-bold text-green-600">₹{total}</p>
          <p className="text-xs text-gray-400">₹{laptop.price_per_day} × {form.rental_days} days</p>
        </div>
        <button type="submit" disabled={submitting || !!error} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition text-lg">
          {submitting ? 'Processing...' : `Confirm Booking — ₹${total}`}
        </button>
      </form>
    </div>
  )
}
