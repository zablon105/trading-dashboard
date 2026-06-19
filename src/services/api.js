import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getTrades = () => api.get('/api/trades/')
export const getTrade = (id) => api.get(`/api/trades/${id}/`)
export const createTrade = (data) => api.post('/api/trades/', data)
export const updateTrade = (id, data) => api.put(`/api/trades/${id}/`, data)
export const deleteTrade = (id) => api.delete(`/api/trades/${id}/`)
export const getTradeSummary = () => api.get('/api/trades/summary/')
export const getTradeAnalytics = () => api.get('/api/trades/analytics/')
export const closeTrade = (id, data) => api.post(`/api/trades/${id}/close/`, data)
export const getAccountSnapshot = () => api.get('/api/account/')

export default api