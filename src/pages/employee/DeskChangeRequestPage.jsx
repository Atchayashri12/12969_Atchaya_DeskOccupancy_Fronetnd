import React, { useEffect, useState } from 'react'
import EmployeeSidebar from '../../components/employee/EmployeeSidebar'
import Navbar from '../../components/shared/Navbar'
import StatusBadge from '../../components/shared/StatusBadge'
import Loader from '../../components/shared/Loader'
import { getAllDesks } from '../../services/deskService'
import { submitDeskChangeRequest, getMyDeskChangeRequests } from '../../services/deskChangeService'
import { getMyBookings } from '../../services/bookingService'
import toast from 'react-hot-toast'
import { FiRefreshCw, FiSend } from 'react-icons/fi'
 
export default function DeskChangeRequestPage() {
  const [desks, setDesks] = useState([])
  const [myRequests, setMyRequests] = useState([])
  const [myBookings, setMyBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
 
  const [form, setForm] = useState({
    currentDeskId: '',
    requestedDeskId: '',
    reason: ''
  })
 
  const fetchAll = async () => {
    try {
      const [d, r, b] = await Promise.all([
        getAllDesks(),
        getMyDeskChangeRequests(),
        getMyBookings()
      ])
      setDesks(d)
      setMyRequests(r)
      setMyBookings(b)
      // Pre-fill current desk if employee has an active approved booking
      const activeBooking = b.find(bk => bk.status === 'APPROVED')
      if (activeBooking) {
        setForm(f => ({ ...f, currentDeskId: activeBooking.deskId }))
      }
    } finally {
      setLoading(false)
    }
  }
 
  useEffect(() => { fetchAll() }, [])
 
  const handleSubmit = async () => {
    if (!form.reason.trim()) { toast.error('Please provide a reason'); return }
    setSubmitting(true)
    try {
      await submitDeskChangeRequest(form)
      toast.success('Desk change request submitted!')
      setForm(f => ({ ...f, requestedDeskId: '', reason: '' }))
      fetchAll()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Submission failed')
    } finally {
      setSubmitting(false)
    }
  }
 
  const availableDesks = desks.filter(d => d.status === 'AVAILABLE')
 
  if (loading) return (
    <div className="app-layout">
      <EmployeeSidebar />
      <div className="main-content"><Navbar title="Desk Change Request" /><Loader /></div>
    </div>
  )
 
  return (
    <div className="app-layout">
      <EmployeeSidebar />
      <div className="main-content">
        <Navbar title="Desk Change Request" />
        <div className="page-title">Request Desk Change</div>
        <div className="page-subtitle">Submit a request to change your assigned desk</div>
 
        {/* Request Form */}
        <div className="card-glass" style={{ maxWidth: 560, marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>
            <FiRefreshCw style={{ marginRight: 8 }} />New Request
          </div>
 
          <div style={{ marginBottom: 16 }}>
            <label className="form-label-custom">Current Desk (optional)</label>
            <input
              className="form-control-custom"
              value={form.currentDeskId}
              onChange={e => setForm({ ...form, currentDeskId: e.target.value })}
              placeholder="e.g. D-101 (auto-filled if you have an active booking)"
            />
          </div>
 
          <div style={{ marginBottom: 16 }}>
            <label className="form-label-custom">Requested Desk</label>
            <select
              className="form-control-custom"
              value={form.requestedDeskId}
              onChange={e => setForm({ ...form, requestedDeskId: e.target.value })}
            >
              <option value="">— Select a desk —</option>
              {availableDesks.map(d => (
                <option key={d.id} value={d.deskId}>
                  {d.deskId} — Floor {d.floor}, {d.zone} Zone
                </option>
              ))}
            </select>
            {availableDesks.length === 0 && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                No available desks at the moment. You can still submit a general request with a reason.
              </div>
            )}
          </div>
 
          <div style={{ marginBottom: 20 }}>
            <label className="form-label-custom">Reason *</label>
            <textarea
              className="form-control-custom"
              rows={4}
              value={form.reason}
              onChange={e => setForm({ ...form, reason: e.target.value })}
              placeholder="Explain why you need a desk change (e.g. proximity to team, ergonomic needs, quieter space...)"
            />
          </div>
 
          <button
            className="btn-primary-custom"
            onClick={handleSubmit}
            disabled={submitting || !form.reason.trim()}
          >
            <FiSend /> {submitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
 
        {/* Request History */}
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 12 }}>
            My Request History
          </div>
          <div className="card-glass">
            <table className="table-custom">
              <thead>
                <tr>
                  <th>Current Desk</th>
                  <th>Requested Desk</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Admin Comment</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {myRequests.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>
                      No requests yet
                    </td>
                  </tr>
                )}
                {myRequests.map(r => (
                  <tr key={r.id}>
                    <td>{r.currentDeskId || '—'}</td>
                    <td style={{ fontWeight: 700 }}>{r.requestedDeskId || '—'}</td>
                    <td style={{ fontSize: 12, maxWidth: 200 }}>{r.reason}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.adminComment || '—'}</td>
                    <td style={{ fontSize: 12 }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
 