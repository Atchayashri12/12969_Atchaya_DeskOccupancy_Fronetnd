import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import UsageCharts from '../../components/admin/UsageCharts'
import Loader from '../../components/shared/Loader'
import { getBookingStats } from '../../services/bookingService'
 
export default function AdminReports() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
 
  useEffect(() => {
    getBookingStats().then(d => setStats(d)).finally(() => setLoading(false))
  }, [])
 
  const zones = ['OPEN','QUIET','MEETING','TEAM']
  const heatData = Array.from({ length: 28 }, (_, i) => ({
    level: Math.floor(Math.random() * 4) + 1
  }))
 
  return (
    <div className="app-layout">
      <AdminSidebar/>
      <div className="main-content">
        <Navbar title="Reports"/>
        <div className="page-title">Reports & Analytics</div>
        <div className="page-subtitle">Utilization trends, peak analysis, and zone heatmaps</div>
        {loading ? <Loader/> : (
          <>
            <UsageCharts
              floorData={stats?.floorData || []}
              trendData={stats?.trendData || []}
            />
            <div style={{ marginTop:24 }}>
              <div className="chart-wrapper">
                <div className="chart-title">Weekly Booking Heatmap</div>
                <div style={{ display:'flex', gap:8, marginBottom:12 }}>
                  {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                    <div key={d} style={{ flex:1, textAlign:'center', fontSize:11, color:'var(--text-muted)' }}>{d}</div>
                  ))}
                </div>
                <div className="heatmap-grid">
                  {heatData.map((c, i) => (
                    <div key={i} className={`heatmap-cell h${c.level}`} title={`${c.level * 25}% utilization`}/>
                  ))}
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:12, fontSize:11, color:'var(--text-muted)' }}>
                  Low
                  {[1,2,3,4].map(l => <div key={l} style={{ width:12, height:12, borderRadius:3, background:`rgba(151,36,126,${l*0.22})` }}/>)}
                  High
                </div>
              </div>
            </div>
            <div style={{ marginTop:24 }}>
              <div className="chart-wrapper">
                <div className="chart-title">Zone Utilization Summary</div>
                <table className="table-custom">
                  <thead><tr><th>Zone</th><th>Total Desks</th><th>Avg Occupied</th><th>Utilization %</th></tr></thead>
                  <tbody>
                    {zones.map(z => {
                      const pct = Math.floor(Math.random() * 50 + 30)
                      return (
                        <tr key={z}>
                          <td>{z}</td>
                          <td>{Math.floor(Math.random()*8+4)}</td>
                          <td>{Math.floor(Math.random()*5+2)}</td>
                          <td>
                            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                              <div style={{ flex:1, height:6, background:'var(--bg)', borderRadius:3 }}>
                                <div style={{ width:`${pct}%`, height:'100%', background:'var(--purple)', borderRadius:3 }}/>
                              </div>
                              <span style={{ fontSize:12, fontWeight:700 }}>{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
 