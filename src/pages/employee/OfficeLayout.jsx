import React, { useEffect, useState, useCallback } from 'react'
import EmployeeSidebar from '../../components/employee/EmployeeSidebar'
import Navbar from '../../components/shared/Navbar'
import DeskGrid from '../../components/shared/DeskGrid'
import Loader from '../../components/shared/Loader'
import { getAllDesks } from '../../services/deskService'
import { useNavigate } from 'react-router-dom'
import { useWebSocket } from '../../hooks/useWebSocket'
import { FiRefreshCw } from 'react-icons/fi'
 
export default function OfficeLayout() {
  const [desks, setDesks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { subscribe, connected } = useWebSocket()
 
  const fetchDesks = useCallback(async () => {
    try { const d = await getAllDesks(); setDesks(d) }
    finally { setLoading(false) }
  }, [])
 
  useEffect(() => { fetchDesks() }, [fetchDesks])
 
  useEffect(() => subscribe('DESK_UPDATED', (updated) => {
    setDesks(prev => prev.map(d => d.id === updated.id ? updated : d))
  }), [subscribe])
 
  return (
    <div className="app-layout">
      <EmployeeSidebar/>
      <div className="main-content">
        <Navbar title="Office Layout"/>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
          <div>
            <div className="page-title">Select Your Desk</div>
            <div className="page-subtitle">Click on an available (green) desk to begin booking</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ fontSize:12, color: connected ? 'var(--available)' : 'var(--text-muted)', display:'flex', alignItems:'center', gap:6 }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background: connected ? 'var(--available)' : 'var(--text-muted)', animation: connected ? 'pulse-dot 2s infinite' : 'none' }}/>
              {connected ? 'Live' : 'Offline'}
            </div>
            <button className="btn-outline-custom" style={{ padding:'8px 16px', fontSize:13 }} onClick={fetchDesks}>
              <FiRefreshCw style={{ marginRight:6 }}/> Refresh
            </button>
          </div>
        </div>
        {loading ? <Loader text="Loading office layout..."/> : (
          <DeskGrid desks={desks} onDeskClick={(desk) => navigate(`/employee/book/${desk.deskId}`)}/>
        )}
      </div>
    </div>
  )
}
 