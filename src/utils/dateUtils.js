import { format, differenceInSeconds, addHours, isPast, parseISO } from 'date-fns'
 
export const formatDate = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'dd MMM yyyy')
 
export const formatDateTime = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'dd MMM yyyy, hh:mm a')
 
export const formatTime = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'hh:mm a')
 
export const getCountdownSeconds = (targetDate) => {
  const secs = differenceInSeconds(new Date(targetDate), new Date())
  return secs > 0 ? secs : 0
}
 
export const formatCountdown = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
}
 
export const isBookingAllowed = (date) => {
  const minAllowed = addHours(new Date(), 24)
  return new Date(date) >= minAllowed
}
 
export const isSLAExpired = (createdAt) =>
  isPast(addHours(new Date(createdAt), 12))
 