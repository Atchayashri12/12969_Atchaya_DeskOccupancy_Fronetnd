import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import BookingRequestsTable from '../../components/admin/BookingRequestsTable'
import Loader from '../../components/shared/Loader'
import { getAllBookings } from '../../services/bookingService'
import { useWebSocket } from '../../hooks/useWebSocket'
 
const FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'EXPIRED']
 
export default function AdminBookingRequests() {
  const [bookings, setBookings] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const { subscribe } = useWebSocket()
 
  const fetch = async () => {
    try {
      const d = await getAllBookings()
      setBookings(d)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }
 
  useEffect(() => { fetch() }, [])
  useEffect(() => subscribe('DESK_UPDATED', fetch), [subscribe])
 
  const filtered = filter === 'ALL' ? bookings : bookings.filter(b => b.status === filter)
 
  return (
    <div className="app-layout">
      <AdminSidebar />
      <div className="main-content">
        <Navbar title="Booking Requests" />
        <div className="page-title">Booking Requests</div>
        <div className="page-subtitle">Manage and respond to employee desk booking requests</div>
        <div className="filter-bar">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="card-glass">
            <BookingRequestsTable bookings={filtered} onRefresh={fetch} />
          </div>
        )}
      </div>
    </div>
  )
}
 