import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import BrowseLaptops from './BrowseLaptops'
import LaptopDetails from './LaptopDetails'
import RentLaptop from './RentLaptop'
import ReturnLaptop from './ReturnLaptop'
import RentalHistory from './RentalHistory'
import AdminDashboard from './AdminDashboard'
import AdminLaptops from './AdminLaptops'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<BrowseLaptops />} />
          <Route path="/laptops/:id" element={<LaptopDetails />} />
          <Route path="/rent/:id" element={<RentLaptop />} />
          <Route path="/return" element={<ReturnLaptop />} />
          <Route path="/history" element={<RentalHistory />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/laptops" element={<AdminLaptops />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
