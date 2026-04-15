import React, { useEffect, useState } from 'react'
import EmployeeSidebar from '../../components/employee/EmployeeSidebar'
import Navbar from '../../components/shared/Navbar'
import MyDeskCard from '../../components/employee/MyDeskCard'
import BookingStatusCard from '../../components/employee/BookingStatusCard'
import Loader from '../../components/shared/Loader'
import { getMyBookings } from '../../services/bookingService'
import { useNavigate } from 'react-router-dom'
import { useWebSocket } from '../../hooks/useWebSocket'
import { FiMap, FiPlusSquare, FiRefreshCw } from 'react-icons/fi'
 
export default function EmployeeDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { subscribe } = useWebSocket()
 
  const fetchData = async () => {
    try { const d = await getMyBookings(); setBookings(d) }
    finally { setLoading(false) }
  }
 
  useEffect(() => { fetchData() }, [])
  useEffect(() => subscribe('NOTIFICATION', () => fetchData()), [subscribe])
 
  const active = bookings.find(b => ['PENDING', 'APPROVED'].includes(b.status))
 
  return (
    <div className="app-layout">
      <EmployeeSidebar />
      <div className="main-content">
        <Navbar title="Employee Dashboard" />
        <div className="page-title">Book Your seats..!</div>
        <div className="page-subtitle">Here's your workspace overview for today</div>
 
        {loading ? <Loader /> : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            <MyDeskCard booking={active} />
            <BookingStatusCard booking={active} />
          </div>
        )}
 
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn-primary-custom" onClick={() => navigate('/employee/layout')}>
            <FiMap /> View Office Layout
          </button>
          {!active && (
            <button className="btn-outline-custom" onClick={() => navigate('/employee/layout')}>
              <FiPlusSquare /> Book a Desk
            </button>
          )}
          {/* NEW: Desk Change Request button */}
          <button className="btn-outline-custom" onClick={() => navigate('/employee/desk-change')}>
            <FiRefreshCw /> Request Desk Change
          </button>
        </div>
 
        {bookings.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
              Booking History
            </div>
            <div className="card-glass">
              <table className="table-custom">
                <thead>
                  <tr><th>Desk</th><th>Zone</th><th>Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {bookings.slice(0, 5).map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 700 }}>{b.deskId}</td>
                      <td>{b.zone}</td>
                      <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
                      <td><span className={`badge-status ${b.status?.toLowerCase()}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
 