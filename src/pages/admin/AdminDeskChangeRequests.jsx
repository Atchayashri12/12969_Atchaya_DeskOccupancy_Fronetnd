import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import StatusBadge from '../../components/shared/StatusBadge'
import Loader from '../../components/shared/Loader'
import { getAllDeskChangeRequests, approveDeskChangeRequest, rejectDeskChangeRequest } from '../../services/deskChangeService'
import { useWebSocket } from '../../hooks/useWebSocket'
import toast from 'react-hot-toast'
import { FiCheck, FiX } from 'react-icons/fi'
 
const FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED']
 
export default function AdminDeskChangeRequests() {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [actionModal, setActionModal] = useState(null)  // { id, type: 'approve'|'reject' }
  const [adminComment, setAdminComment] = useState('')
  const [acting, setActing] = useState(false)
  const { subscribe } = useWebSocket()
 
  const fetchData = async () => {
    try { const d = await getAllDeskChangeRequests(); setRequests(d) }
    catch (e) { console.error(e) }
    finally { setLoading(false) }
  }
 
  useEffect(() => { fetchData() }, [])
  useEffect(() => subscribe('DESK_CHANGE_REQUESTED', fetchData), [subscribe])
 
  const openModal = (id, type) => { setActionModal({ id, type }); setAdminComment('') }
 
  const handleAction = async () => {
    setActing(true)
    try {
      const payload = { adminComment: adminComment.trim() || null }
      if (actionModal.type === 'approve') {
        await approveDeskChangeRequest(actionModal.id, payload)
        toast.success('Request approved!')
      } else {
        await rejectDeskChangeRequest(actionModal.id, payload)
        toast.success('Request rejected')
      }
      setActionModal(null)
      fetchData()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Action failed')
    } finally {
      setActing(false)
    }
  }
 
  const filtered = filter === 'ALL' ? requests : requests.filter(r => r.status === filter)
 
  return (
    <div className="app-layout">
      <AdminSidebar />
      <div className="main-content">
        <Navbar title="Desk Change Requests" />
        <div className="page-title">Desk Change Requests</div>
        <div className="page-subtitle">Review and respond to employee desk reassignment requests</div>
 
        <div className="filter-bar">
          {FILTERS.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
              {f === 'PENDING' && requests.filter(r => r.status === 'PENDING').length > 0 && (
                <span style={{
                  background: 'var(--red)', color: '#fff', borderRadius: '50%',
                  fontSize: 10, padding: '1px 5px', marginLeft: 6
                }}>
                  {requests.filter(r => r.status === 'PENDING').length}
                </span>
              )}
            </button>
          ))}
        </div>
 
        {loading ? <Loader /> : (
          <div className="card-glass">
            <div style={{ overflowX: 'auto' }}>
              <table className="table-custom">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Current Desk</th>
                    <th>Requested Desk</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>
                        No requests found
                      </td>
                    </tr>
                  )}
                  {filtered.map(r => (
                    <tr key={r.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{r.employeeName}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.employeeEmail}</div>
                      </td>
                      <td>{r.currentDeskId || '—'}</td>
                      <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                        {r.requestedDeskId || '—'}
                      </td>
                      <td style={{ fontSize: 12, maxWidth: 200 }}>{r.reason}</td>
                      <td><StatusBadge status={r.status} /></td>
                      <td style={{ fontSize: 12 }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td>
                        {r.status === 'PENDING' && (
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              className="btn-primary-custom"
                              style={{ padding: '6px 14px', fontSize: 12 }}
                              onClick={() => openModal(r.id, 'approve')}
                            >
                              <FiCheck /> Approve
                            </button>
                            <button
                              className="btn-danger-custom"
                              style={{ padding: '6px 14px', fontSize: 12 }}
                              onClick={() => openModal(r.id, 'reject')}
                            >
                              <FiX /> Reject
                            </button>
                          </div>
                        )}
                        {r.status !== 'PENDING' && r.adminComment && (
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                            {r.adminComment}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
 
      {/* Approve / Reject Modal */}
      {actionModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">
              {actionModal.type === 'approve' ? 'Approve' : 'Reject'} Desk Change Request
            </div>
            <label className="form-label-custom">
              Admin Comment {actionModal.type === 'reject' ? '*' : '(optional)'}
            </label>
            <textarea
              className="form-control-custom"
              rows={4}
              value={adminComment}
              onChange={e => setAdminComment(e.target.value)}
              placeholder={
                actionModal.type === 'approve'
                  ? 'Optional note to employee...'
                  : 'Explain why this request is being rejected...'
              }
            />
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button
                className={actionModal.type === 'approve' ? 'btn-primary-custom' : 'btn-danger-custom'}
                onClick={handleAction}
                disabled={acting || (actionModal.type === 'reject' && !adminComment.trim())}
              >
                {acting ? 'Processing...' : `Confirm ${actionModal.type === 'approve' ? 'Approve' : 'Reject'}`}
              </button>
              <button className="btn-outline-custom" onClick={() => setActionModal(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
 