import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import KPICards from '../../components/admin/KPICards'
import UsageCharts from '../../components/admin/UsageCharts'
import Loader from '../../components/shared/Loader'
import { getBookingStats } from '../../services/bookingService'
 
export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
 
  useEffect(() => {
    getBookingStats().then(d => setStats(d)).finally(() => setLoading(false))
  }, [])
 
  return (
    <div className="app-layout">
      <AdminSidebar/>
      <div className="main-content">
        <Navbar title="Admin Dashboard"/>
        <div className="page-title">Dashboard Overview</div>
        <div className="page-subtitle">Real-time workspace utilization and booking metrics</div>
        {loading ? <Loader/> : (
          <>
            <KPICards stats={stats}/>
            <UsageCharts
              floorData={stats?.floorData || []}
              trendData={stats?.trendData || []}
            />
          </>
        )}
      </div>
    </div>
  )
}
 