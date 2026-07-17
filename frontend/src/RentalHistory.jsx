import { useState, useEffect } from 'react'
import { getRentals } from './api'

export default function RentalHistory() {
  const [rentals, setRentals] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    setLoading(true)
    getRentals(filter ? { status: filter } : {}).then((r) => setRentals(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Rental History</h1>
        <div className="flex gap-2">
          {['', 'active', 'returned'].map((f) => (
            <button key={f} onClick={() => { setFilter(f); setSelected(null) }} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              {f === '' ? 'All' : f === 'active' ? 'Active' : 'Returned'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : rentals.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow border text-gray-500">No rental records.</div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-3 py-3 text-left">Laptop</th>
                <th className="px-3 py-3 text-left">Customer</th>
                <th className="px-3 py-3 text-left">Email</th>
                <th className="px-3 py-3 text-left">Phone</th>
                <th className="px-3 py-3 text-left">ID / Purpose</th>
                <th className="px-3 py-3 text-left">Date</th>
                <th className="px-3 py-3 text-left">Days</th>
                <th className="px-3 py-3 text-left">Total</th>
                <th className="px-3 py-3 text-left">Status</th>
                <th className="px-3 py-3 text-left">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rentals.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelected(selected?.id === r.id ? null : r)}>
                  <td className="px-3 py-2.5 font-medium">{r.laptop?.brand} {r.laptop?.model}</td>
                  <td className="px-3 py-2.5">{r.customer_name}</td>
                  <td className="px-3 py-2.5 text-xs">{r.email}</td>
                  <td className="px-3 py-2.5">{r.phone}</td>
                  <td className="px-3 py-2.5 text-xs">{r.id_proof} · {r.purpose}</td>
                  <td className="px-3 py-2.5 text-xs">{new Date(r.rental_date).toLocaleDateString()}</td>
                  <td className="px-3 py-2.5">{r.rental_days}</td>
                  <td className="px-3 py-2.5 font-bold text-green-600">₹{r.total_amount}</td>
                  <td className="px-3 py-2.5"><span className={`px-2 py-1 rounded text-xs font-bold ${r.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{r.status}</span></td>
                  <td className="px-3 py-2.5 text-xs text-gray-400">{r.ip_address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Expanded detail panel */}
      {selected && (
        <div className="mt-4 bg-white rounded-xl shadow p-6 border border-indigo-100">
          <h3 className="font-bold text-lg mb-3">Full Details — {selected.customer_name}</h3>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div><span className="text-gray-400">Name:</span> <span className="font-semibold">{selected.customer_name}</span></div>
            <div><span className="text-gray-400">Email:</span> <span className="font-semibold">{selected.email}</span></div>
            <div><span className="text-gray-400">Phone:</span> <span className="font-semibold">{selected.phone}</span></div>
            <div><span className="text-gray-400">ID Proof:</span> <span className="font-semibold">{selected.id_proof} — {selected.id_proof_number}</span></div>
            <div><span className="text-gray-400">Purpose:</span> <span className="font-semibold">{selected.purpose}</span></div>
            <div><span className="text-gray-400">Organization:</span> <span className="font-semibold">{selected.organization || 'N/A'}</span></div>
            <div><span className="text-gray-400">IP Address:</span> <span className="font-sans bg-gray-100 px-1 rounded">{selected.ip_address}</span></div>
            <div><span className="text-gray-400">Location:</span> <span>{selected.location}</span></div>
            <div><span className="text-gray-400">Total:</span> <span className="font-bold text-green-600 text-lg">₹{selected.total_amount}</span></div>
          </div>
        </div>
      )}
    </div>
  )
}
