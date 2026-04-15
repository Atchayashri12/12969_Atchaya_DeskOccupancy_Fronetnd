export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
 
export const validateRequired = (value) =>
  value !== null && value !== undefined && String(value).trim() !== ''
 
export const validateBookingDate = (date) => {
  if (!date) return 'Date is required'
  const selected = new Date(date)
  const min = new Date()
  min.setHours(min.getHours() + 24)
  if (selected < min) return 'Booking must be at least 24 hours in advance'
  return null
}
 