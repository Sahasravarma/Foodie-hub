import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 8000 })

export const authApi = {
  register: data => api.post('/auth/register', data),
  login: data => api.post('/auth/login', data)
}

export const menuApi = {
  getAll: params => api.get('/menu', { params }),
  getCategories: () => api.get('/menu/categories')
}

export const orderApi = {
  create: data => api.post('/orders', data),
  status: id => api.get(`/orders/${id}/status`)
}

export default api
