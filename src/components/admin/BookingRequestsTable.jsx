import React, { useState } from 'react'
import StatusBadge from '../shared/StatusBadge'
import CountdownTimer from '../shared/CountDownTimer'
import { approveBooking, rejectBooking } from '../../services/bookingService'
import toast from 'react-hot-toast'
import { FiCheck, FiX } from 'react-icons/fi'
 
export default function BookingRequestsTable({ bookings, onRefresh }) {
  const [rejectModal, setRejectModal] = useState(null)
  const [reason, setReason] = useState('')
 
  const handleApprove = async (id) => {
    try {
      await approveBooking(id)
      toast.success('Booking approved!')
      onRefresh()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to approve')
    }
  }
 
  const handleReject = async () => {
    if (!reason.trim()) { toast.error('Please provide a reason'); return }
    try {
      await rejectBooking(rejectModal, reason)
      toast.success('Booking rejected')
      setRejectModal(null)
      setReason('')
      onRefresh()
    } catch (e) {
      toast.error('Failed to reject')
    }
  }
 
  return (
    <>
      <div style={{ overflowX: 'auto' }}>
        <table className="table-custom">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Desk</th>
              <th>Zone</th>
              <th>Date</th>
              <th>Status</th>
              <th>SLA Remaining</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>
                  No booking requests
                </td>
              </tr>
            )}
            {bookings.map(b => {
              const sla = new Date(new Date(b.createdAt).getTime() + 12 * 3600000)
              return (
                <tr key={b.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{b.employeeName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{b.employeeEmail}</div>
                  </td>
                  <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>{b.deskId}</td>
                  <td>{b.zone}</td>
                  <td style={{ fontSize: 13 }}>{new Date(b.bookingDate).toLocaleDateString()}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td>
                    {b.status === 'PENDING'
                      ? <CountdownTimer targetDate={sla} />
                      : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
                    }
                  </td>
                  <td>
                    {b.status === 'PENDING' && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn-primary-custom"
                          style={{ padding: '6px 14px', fontSize: 12 }}
                          onClick={() => handleApprove(b.id)}
                        >
                          <FiCheck /> Approve
                        </button>
                        <button
                          className="btn-danger-custom"
                          style={{ padding: '6px 14px', fontSize: 12 }}
                          onClick={() => setRejectModal(b.id)}
                        >
                          <FiX /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
 
      {rejectModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">Reject Booking</div>
            <label className="form-label-custom">Reason for Rejection *</label>
            <textarea
              className="form-control-custom"
              rows={4}
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Explain why this request is being rejected..."
            />
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn-danger-custom" onClick={handleReject}>Confirm Reject</button>
              <button className="btn-outline-custom" onClick={() => { setRejectModal(null); setReason('') }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
 