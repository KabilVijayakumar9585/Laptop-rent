import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getDashboard } from './api'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboard().then((r) => setData(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-12 text-gray-500">Loading dashboard...</div>
  if (!data) return <div className="text-center py-12 text-red-500">Failed to load dashboard</div>

  const stats = [
    { label: 'Total Laptops', value: data.total_laptops, icon: '💻', color: 'from-indigo-500 to-indigo-600' },
    { label: 'Available', value: data.available_laptops, icon: '✅', color: 'from-green-500 to-green-600' },
    { label: 'Rented', value: data.rented_laptops, icon: '📦', color: 'from-amber-500 to-amber-600' },
    { label: 'Total Revenue', value: `₹${data.total_revenue}`, icon: '💰', color: 'from-purple-500 to-purple-600' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <Link to="/admin/laptops" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition shadow-lg shadow-indigo-200">Manage Laptops</Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((s, i) => (
          <div key={i} className={`bg-gradient-to-br ${s.color} rounded-xl shadow-lg p-5 text-white`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <p className="text-sm opacity-80">{s.label}</p>
            <p className="text-3xl font-extrabold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Rentals</h2>
      <div className="bg-white rounded-xl shadow overflow-hidden border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Laptop</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Purpose</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Days</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.recent_rentals.length === 0 ? (
              <tr><td colSpan="10" className="px-4 py-6 text-center text-gray-500">No rentals yet</td></tr>
            ) : (
              data.recent_rentals.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5 font-medium">{r.laptop?.brand} {r.laptop?.model}</td>
                  <td className="px-4 py-2.5">{r.customer_name}</td>
                  <td className="px-4 py-2.5 text-xs">{r.email}</td>
                  <td className="px-4 py-2.5">{r.phone}</td>
                  <td className="px-4 py-2.5 text-xs">{r.purpose}</td>
                  <td className="px-4 py-2.5 text-xs">{new Date(r.rental_date).toLocaleDateString()}</td>
                  <td className="px-4 py-2.5">{r.rental_days}</td>
                  <td className="px-4 py-2.5 font-bold text-green-600">₹{r.total_amount}</td>
                  <td className="px-4 py-2.5"><span className={`px-2 py-1 rounded text-xs font-bold ${r.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{r.status}</span></td>
                  <td className="px-4 py-2.5 text-xs text-gray-400">{r.ip_address}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
