import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import Loader from '../../components/shared/Loader'
import api from '../../services/api'
import { formatDateTime } from '../../utils/dateUtils'
 
export default function AdminAuditLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
 
  useEffect(() => {
    api.get('/audit-logs').then(r => setLogs(r.data)).finally(() => setLoading(false))
  }, [])
 
  const filtered = logs.filter(l =>
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.performedBy?.toLowerCase().includes(search.toLowerCase())
  )
 
  const actionColors = {
    APPROVED: 'var(--available)', REJECTED: 'var(--red)',
    REASSIGNED: 'var(--pending)', CREATED: 'var(--maintenance)',
    EXPIRED: 'var(--expired)'
  }
 
  return (
    <div className="app-layout">
      <AdminSidebar/>
      <div className="main-content">
        <Navbar title="Audit Logs"/>
        <div className="page-title">Audit Logs</div>
        <div className="page-subtitle">Immutable record of all system actions</div>
        <div style={{ marginBottom:20 }}>
          <input
            className="form-control-custom"
            style={{ maxWidth:360 }}
            placeholder="Search by action or user..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        {loading ? <Loader/> : (
          <div className="card-glass">
            {filtered.length === 0 && (
              <div style={{ textAlign:'center', color:'var(--text-muted)', padding:'40px' }}>No logs found</div>
            )}
            {filtered.map(log => (
              <div key={log.id} className="audit-entry">
                <div className="audit-time">{formatDateTime(log.timestamp)}</div>
                <div style={{ width:3, background: actionColors[log.action] || 'var(--border)', borderRadius:2, flexShrink:0 }}/>
                <div>
                  <div className="audit-action">{log.action}</div>
                  <div className="audit-detail">{log.details} · by <strong>{log.performedBy}</strong></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
 