import React from 'react'
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'
 
const tooltipStyle = {
  contentStyle: { background:'#1a1847', border:'1px solid rgba(151,36,126,0.25)', borderRadius:8, color:'#fff', fontSize:12 },
  labelStyle: { color:'#97247e' }
}
 
export default function UsageCharts({ floorData = [], trendData = [] }) {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
      <div className="chart-wrapper">
        <div className="chart-title">Floor-wise Utilization</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={floorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
            <XAxis dataKey="floor" stroke="rgba(255,255,255,0.3)" fontSize={12}/>
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12}/>
            <Tooltip {...tooltipStyle}/>
            <Bar dataKey="occupied" fill="#e01950" radius={[4,4,0,0]}/>
            <Bar dataKey="available" fill="#00c853" radius={[4,4,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-wrapper">
        <div className="chart-title">Daily Booking Trend</div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" fontSize={12}/>
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12}/>
            <Tooltip {...tooltipStyle}/>
            <Line type="monotone" dataKey="bookings" stroke="#97247e" strokeWidth={2} dot={{ fill:'#97247e', r:4 }}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
 