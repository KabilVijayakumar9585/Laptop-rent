import { useState, useEffect } from 'react'
import { getRentals, returnLaptop } from './api'

export default function ReturnLaptop() {
  const [rentals, setRentals] = useState([])
  const [loading, setLoading] = useState(true)

  const fetch = () => {
    getRentals({ status: 'active' }).then((r) => setRentals(r.data)).catch(() => {}).finally(() => setLoading(false))
  }
  useEffect(() => { fetch() }, [])

  const handleReturn = (id) => {
    if (!window.confirm('Confirm return?')) return
    returnLaptop(id).then(() => fetch()).catch(() => alert('Failed'))
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Return a Laptop</h1>
      {rentals.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow border text-gray-500">No active rentals.</div>
      ) : (
        <div className="space-y-4">
          {rentals.map((r) => (
            <div key={r.id} className="bg-white rounded-xl shadow p-5 border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded">ACTIVE</span>
                    <span className="text-xs text-gray-400">{r.ip_address} · {r.location}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-800">{r.laptop?.brand} {r.laptop?.model}</h3>
                  <div className="grid sm:grid-cols-3 gap-2 text-sm">
                    <div><span className="text-gray-400">Customer:</span> <span className="font-semibold">{r.customer_name}</span></div>
                    <div><span className="text-gray-400">Email:</span> <span className="font-semibold">{r.email}</span></div>
                    <div><span className="text-gray-400">Phone:</span> <span className="font-semibold">{r.phone}</span></div>
                    <div><span className="text-gray-400">ID:</span> <span className="font-semibold">{r.id_proof} - {r.id_proof_number}</span></div>
                    <div><span className="text-gray-400">Purpose:</span> <span className="font-semibold">{r.purpose}</span></div>
                    <div><span className="text-gray-400">Org:</span> <span className="font-semibold">{r.organization || 'N/A'}</span></div>
                    <div><span className="text-gray-400">Date:</span> <span className="font-semibold">{new Date(r.rental_date).toLocaleDateString()}</span></div>
                    <div><span className="text-gray-400">Days:</span> <span className="font-semibold">{r.rental_days}</span></div>
                    <div><span className="text-gray-400">Total:</span> <span className="font-bold text-green-600">₹{r.total_amount}</span></div>
                  </div>
                </div>
                <button onClick={() => handleReturn(r.id)} className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-bold transition whitespace-nowrap shadow-lg shadow-red-200">
                  Return
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
