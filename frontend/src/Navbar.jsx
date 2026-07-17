import { Link, useLocation } from 'react-router-dom'

const links = [
  { path: '/', label: 'Home' },
  { path: '/browse', label: 'Browse' },
  { path: '/return', label: 'Return' },
  { path: '/history', label: 'History' },
  { path: '/admin', label: 'Admin' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold tracking-tight">
          💻 LaptopRent
        </Link>
        <div className="flex gap-1">
          {links.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                pathname === l.path ? 'bg-indigo-500' : 'hover:bg-indigo-600'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
