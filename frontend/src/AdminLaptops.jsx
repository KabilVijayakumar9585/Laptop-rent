import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getLaptops, createLaptop, updateLaptop, deleteLaptop } from './api'

const CATEGORIES = ['Gaming', 'Business', 'Student', 'Creative', 'Ultrabook']

export default function AdminLaptops() {
  const [laptops, setLaptops] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ brand: '', model: '', category: 'General', processor: '', ram_gb: 8, storage: '', display: '', graphics: '', weight_kg: '', os: '', price_per_day: 500, image_url: '', description: '' })

  const fetch = () => { getLaptops().then((r) => setLaptops(r.data)).catch(() => {}).finally(() => setLoading(false)) }
  useEffect(() => { fetch() }, [])

  const resetForm = () => {
    setForm({ brand: '', model: '', category: 'General', processor: '', ram_gb: 8, storage: '', display: '', graphics: '', weight_kg: '', os: '', price_per_day: 500, image_url: '', description: '' })
    setEditing(null); setShowForm(false)
  }

  const handleEdit = (l) => {
    setForm({ brand: l.brand, model: l.model, category: l.category, processor: l.processor, ram_gb: l.ram_gb, storage: l.storage, display: l.display || '', graphics: l.graphics || '', weight_kg: l.weight_kg || '', os: l.os || '', price_per_day: l.price_per_day, image_url: l.image_url || '', description: l.description || '' })
    setEditing(l.id); setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { ...form, ram_gb: parseInt(form.ram_gb), price_per_day: parseInt(form.price_per_day), weight_kg: form.weight_kg ? parseFloat(form.weight_kg) : null }
    if (editing) { updateLaptop(editing, payload).then(() => { fetch(); resetForm() }).catch(() => alert('Failed')) }
    else { createLaptop(payload).then(() => { fetch(); resetForm() }).catch(() => alert('Failed')) }
  }

  const handleDelete = (id) => { if (!window.confirm('Delete?')) return; deleteLaptop(id).then(() => fetch()).catch(() => alert('Failed')) }

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div><Link to="/admin" className="text-indigo-600 hover:underline text-sm">← Dashboard</Link><h1 className="text-3xl font-bold text-gray-800 mt-1">Manage Laptops (40)</h1></div>
        <button onClick={() => { resetForm(); setShowForm(true) }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold transition shadow-lg shadow-indigo-200">+ Add Laptop</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{editing ? 'Edit Laptop' : 'Add New Laptop'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
              <input required placeholder="Brand" value={form.brand} onChange={(e) => update('brand', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input required placeholder="Model" value={form.model} onChange={(e) => update('model', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <select value={form.category} onChange={(e) => update('category', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
              <input required placeholder="Processor" value={form.processor} onChange={(e) => update('processor', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input required type="number" placeholder="RAM (GB)" value={form.ram_gb} onChange={(e) => update('ram_gb', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input required placeholder="Storage" value={form.storage} onChange={(e) => update('storage', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input placeholder="Display" value={form.display} onChange={(e) => update('display', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input placeholder="Graphics" value={form.graphics} onChange={(e) => update('graphics', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input type="number" step="0.01" placeholder="Weight (kg)" value={form.weight_kg} onChange={(e) => update('weight_kg', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input placeholder="OS" value={form.os} onChange={(e) => update('os', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input required type="number" placeholder="Price/Day (₹)" value={form.price_per_day} onChange={(e) => update('price_per_day', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 col-span-2" />
              <input placeholder="Image URL" value={form.image_url} onChange={(e) => update('image_url', e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 col-span-2" />
              <textarea placeholder="Description" value={form.description} onChange={(e) => update('description', e.target.value)} rows="2" className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 col-span-2" />
              <div className="col-span-2 flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-bold transition">{editing ? 'Update' : 'Create'}</button>
                <button type="button" onClick={resetForm} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 rounded-lg font-bold transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? <div className="text-center py-12 text-gray-500">Loading...</div> : (
        <div className="bg-white rounded-xl shadow overflow-hidden border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-3 py-3 text-left">ID</th>
                <th className="px-3 py-3 text-left">Laptop</th>
                <th className="px-3 py-3 text-left">Category</th>
                <th className="px-3 py-3 text-left">Price/Day</th>
                <th className="px-3 py-3 text-left">Status</th>
                <th className="px-3 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {laptops.map((l) => (
                <tr key={l.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2.5 text-xs text-gray-400">#{l.id}</td>
                  <td className="px-3 py-2.5 font-medium">{l.brand} {l.model}</td>
                  <td className="px-3 py-2.5"><span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{l.category}</span></td>
                  <td className="px-3 py-2.5 font-bold text-green-600">₹{l.price_per_day}</td>
                  <td className="px-3 py-2.5"><span className={`px-2 py-1 rounded text-xs font-bold ${l.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{l.is_available ? 'Available' : 'Rented'}</span></td>
                  <td className="px-3 py-2.5 flex gap-2">
                    <button onClick={() => handleEdit(l)} className="text-indigo-600 hover:text-indigo-800 font-semibold text-xs">Edit</button>
                    <button onClick={() => handleDelete(l.id)} className="text-red-500 hover:text-red-700 font-semibold text-xs">Delete</button>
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
