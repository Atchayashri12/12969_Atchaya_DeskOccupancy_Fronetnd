import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import LiveOfficeView from '../../components/admin/LiveOfficeView'
import Loader from '../../components/shared/Loader'
import { getAllDesks } from '../../services/deskService'
import { getAllBookings } from '../../services/bookingService'
import { useWebSocket } from '../../hooks/useWebSocket'
 
export default function AdminLiveView() {
  const [desks, setDesks] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const { subscribe, connected } = useWebSocket()
 
  const fetch = async () => {
    const [d, b] = await Promise.all([getAllDesks(), getAllBookings()])
    setDesks(d); setBookings(b)
    setLoading(false)
  }
 
  useEffect(() => { fetch() }, [])
  useEffect(() => subscribe('DESK_UPDATED', (updated) => {
    setDesks(prev => prev.map(d => d.id === updated.id ? updated : d))
  }), [subscribe])
 
  return (
    <div className="app-layout">
      <AdminSidebar/>
      <div className="main-content">
        <Navbar title="Live Office View"/>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
          <div>
            <div className="page-title">Live Office View</div>
            <div className="page-subtitle">Real-time desk occupancy — click occupied desks to reassign</div>
          </div>
          <div style={{ fontSize:12, color: connected ? 'var(--available)' : 'var(--text-muted)', display:'flex', alignItems:'center', gap:6 }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background: connected ? 'var(--available)' : 'var(--text-muted)' }}/>
            {connected ? 'Live Updates Active' : 'Connecting...'}
          </div>
        </div>
        {loading ? <Loader/> : <LiveOfficeView desks={desks} bookings={bookings} onRefresh={fetch}/>}
      </div>
    </div>
  )
}
 