import React, { useEffect, useState } from 'react'
import EmployeeSidebar from '../../components/employee/EmployeeSidebar'
import Navbar from '../../components/shared/Navbar'
import BookingStatusCard from '../../components/employee/BookingStatusCard'
import StatusBadge from '../../components/shared/StatusBadge'
import Loader from '../../components/shared/Loader'
import { getMyBookings, cancelBooking } from '../../services/bookingService'
import toast from 'react-hot-toast'
import { formatDate } from '../../utils/dateUtils'
 
export default function BookingStatus() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelModal, setCancelModal] = useState(null)   // bookingId to cancel
  const [cancelReason, setCancelReason] = useState('')
  const [cancelling, setCancelling] = useState(false)
 
  const fetchData = async () => {
    try { const d = await getMyBookings(); setBookings(d) }
    finally { setLoading(false) }
  }
 
  useEffect(() => { fetchData() }, [])
 
  const active = bookings.find(b => ['PENDING', 'APPROVED'].includes(b.status))
 
  const openCancelModal = (id) => {
    setCancelModal(id)
    setCancelReason('')
  }
 
  const handleCancel = async () => {
    if (!cancelReason.trim()) { toast.error('Please provide a cancellation reason'); return }
    setCancelling(true)
    try {
      await cancelBooking(cancelModal, cancelReason.trim())
      toast.success('Booking cancelled')
      setCancelModal(null)
      setCancelReason('')
      fetchData()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Cancel failed')
    } finally {
      setCancelling(false)
    }
  }
 
  return (
    <div className="app-layout">
      <EmployeeSidebar />
      <div className="main-content">
        <Navbar title="My Bookings" />
        <div className="page-title">Booking Status</div>
        <div className="page-subtitle">Track your current and past desk bookings</div>
 
        {loading ? <Loader /> : (
          <>
            {active && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 12 }}>
                  Active Request
                </div>
                <BookingStatusCard booking={active} />
                <button
                  className="btn-danger-custom"
                  style={{ marginTop: 12, padding: '8px 20px', fontSize: 13 }}
                  onClick={() => openCancelModal(active.id)}
                >
                  Cancel Booking
                </button>
              </div>
            )}
 
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 12 }}>History</div>
              <div className="card-glass">
                <table className="table-custom">
                  <thead>
                    <tr><th>Desk</th><th>Zone</th><th>Date</th><th>Status</th><th>Note</th></tr>
                  </thead>
                  <tbody>
                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>
                          No bookings yet
                        </td>
                      </tr>
                    )}
                    {bookings.map(b => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 700 }}>{b.deskId}</td>
                        <td>{b.zone}</td>
                        <td>{formatDate(b.bookingDate)}</td>
                        <td><StatusBadge status={b.status} /></td>
                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {b.status === 'CANCELLED' && b.cancellationReason
                            ? `Cancelled: ${b.cancellationReason}`
                            : b.rejectionReason
                            ? `Rejected: ${b.rejectionReason}`
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
 
      {/* Cancel Booking Modal */}
      {cancelModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">Cancel Booking</div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
              Please provide a reason for cancelling this booking. This will be visible to the admin.
            </p>
            <label className="form-label-custom">Cancellation Reason *</label>
            <textarea
              className="form-control-custom"
              rows={4}
              value={cancelReason}
              onChange={e => setCancelReason(e.target.value)}
              placeholder="e.g. Working from home that day, plans changed..."
            />
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button
                className="btn-danger-custom"
                onClick={handleCancel}
                disabled={cancelling}
              >
                {cancelling ? 'Cancelling...' : 'Confirm Cancel'}
              </button>
              <button
                className="btn-outline-custom"
                onClick={() => { setCancelModal(null); setCancelReason('') }}
              >
                Keep Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
 