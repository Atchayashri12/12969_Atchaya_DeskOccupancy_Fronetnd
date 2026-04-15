import api from './api'
 
export const submitDeskChangeRequest  = (data)   => api.post('/desk-change-requests', data).then(r => r.data)
export const getMyDeskChangeRequests  = ()        => api.get('/desk-change-requests/my').then(r => r.data)
export const getAllDeskChangeRequests  = ()        => api.get('/desk-change-requests').then(r => r.data)
export const approveDeskChangeRequest = (id, data) => api.put(`/desk-change-requests/${id}/approve`, data || {}).then(r => r.data)
export const rejectDeskChangeRequest  = (id, data) => api.put(`/desk-change-requests/${id}/reject`, data || {}).then(r => r.data)
 