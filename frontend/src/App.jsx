import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import BrowseLaptops from './BrowseLaptops'
import RentLaptop from './RentLaptop'
import ReturnLaptop from './ReturnLaptop'
import RentalHistory from './RentalHistory'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<BrowseLaptops />} />
          <Route path="/rent/:laptopId" element={<RentLaptop />} />
          <Route path="/return" element={<ReturnLaptop />} />
          <Route path="/history" element={<RentalHistory />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
