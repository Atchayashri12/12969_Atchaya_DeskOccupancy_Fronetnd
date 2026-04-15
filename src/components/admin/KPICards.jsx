import React from 'react'
import { FiMonitor, FiUsers, FiClock, FiTrendingUp } from 'react-icons/fi'
 
export default function KPICards({ stats }) {
  const cards = [
    { label: 'Total Desks',   value: stats?.totalDesks   ?? '—', icon: <FiMonitor/>,    color: 'blue'   },
    { label: 'Occupied',      value: stats?.occupied      ?? '—', icon: <FiUsers/>,      color: 'red'    },
    { label: 'Available',     value: stats?.available     ?? '—', icon: <FiMonitor/>,    color: 'green'  },
    { label: 'Pending Requests', value: stats?.pendingRequests ?? '—', icon: <FiClock/>, color: 'purple' },
    { label: 'Utilization',   value: stats?.utilization ? `${stats.utilization}%` : '—', icon: <FiTrendingUp/>, color: 'blue' },
  ]
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:16, marginBottom:28 }}>
      {cards.map(c => (
        <div key={c.label} className={`kpi-card ${c.color}`}>
          <div className="kpi-icon">{c.icon}</div>
          <div className="kpi-value">{c.value}</div>
          <div className="kpi-label">{c.label}</div>
        </div>
      ))}
    </div>
  )
}
 