import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
})

// ---- Laptops ----
export const getLaptops = (available) => {
  const params = available !== undefined ? { available } : {}
  return api.get('/laptops', { params })
}

export const getLaptop = (id) => api.get(`/laptops/${id}`)

// ---- Rentals ----
export const rentLaptop = (laptopId, renterName, renterEmail, renterPhone, renterAddress, rentalDays) =>
  api.post('/rentals', {
    laptop_id: laptopId,
    renter_name: renterName,
    renter_email: renterEmail,
    renter_phone: renterPhone,
    renter_address: renterAddress,
    rental_days: rentalDays,
  })

export const returnLaptop = (rentalId) =>
  api.put(`/rentals/${rentalId}/return`)

export const getRentals = (activeOnly = false) => {
  const params = activeOnly ? { active_only: true } : {}
  return api.get('/rentals', { params })
}

export default api
