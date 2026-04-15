import api from './api'
 
export const getAllDesks  = ()     => api.get('/desks').then(r => r.data)
export const getDeskById  = (id)   => api.get(`/desks/${id}`).then(r => r.data)
export const createDesk   = (data) => api.post('/desks', data).then(r => r.data)
export const updateDesk   = (id, data) => api.put(`/desks/${id}`, data).then(r => r.data)
export const deleteDesk   = (id)   => api.delete(`/desks/${id}`).then(r => r.data)
export const getDesksByZone = (zone) => api.get(`/desks/zone/${zone}`).then(r => r.data)
 