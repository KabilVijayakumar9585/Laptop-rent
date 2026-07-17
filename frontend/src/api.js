import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8000/api' })

// Laptops
export const getLaptops = (params = {}) => api.get('/laptops', { params })
export const getLaptop = (id) => api.get(`/laptops/${id}`)
export const createLaptop = (data) => api.post('/laptops', data)
export const updateLaptop = (id, data) => api.put(`/laptops/${id}`, data)
export const deleteLaptop = (id) => api.delete(`/laptops/${id}`)

// Rentals
export const rentLaptop = (data) => api.post('/rent', data)
export const returnLaptop = (id) => api.put(`/return/${id}`)
export const getRentals = (params = {}) => api.get('/rentals', { params })

// Dashboard
export const getDashboard = () => api.get('/dashboard')

export default api
