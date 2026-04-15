import api from './api'
 
export const getMyBookings   = ()              => api.get('/bookings/my').then(r => r.data)
export const createBooking   = (data)          => api.post('/bookings', data).then(r => r.data)
export const getBookingStats = ()              => api.get('/bookings/stats').then(r => r.data)
 
/**
 * Cancel a booking — now requires a reason object: { reason: "..." }
 */
export const cancelBooking   = (id, reason)   => api.delete(`/bookings/${id}`, { data: { reason } }).then(r => r.data)
 
// Admin endpoints
export const getAllBookings   = (params)       => api.get('/admin/bookings', { params }).then(r => r.data)
export const approveBooking  = (id)            => api.put(`/admin/bookings/${id}/approve`).then(r => r.data)
export const rejectBooking   = (id, reason)    => api.put(`/admin/bookings/${id}/reject`, { reason }).then(r => r.data)
export const reassignDesk    = (data)          => api.put('/admin/bookings/reassign', data).then(r => r.data)
 export const getBookedSlots = async (deskId, date) => {
  // date should be a string in "YYYY-MM-DD" format
  const response = await api.get('/bookings/slots', {
    params: { deskId, date }
  })
  return response.data  // Array of { startTime, endTime, status }
}