import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import DeskManagementTable from '../../components/admin/DeskManagementTable'
import Loader from '../../components/shared/Loader'
import { getAllDesks } from '../../services/deskService'
 
export default function AdminDeskManagement() {
  const [desks, setDesks] = useState([])
  const [loading, setLoading] = useState(true)
 
  const fetch = async () => {
    try { const d = await getAllDesks(); setDesks(d) }
    finally { setLoading(false) }
  }
 
  useEffect(() => { fetch() }, [])
 
  return (
    <div className="app-layout">
      <AdminSidebar/>
      <div className="main-content">
        <Navbar title="Desk Management"/>
        <div className="page-title">Desk Management</div>
        <div className="page-subtitle">Add, edit, and manage all office desks</div>
        {loading ? <Loader/> : (
          <div className="card-glass">
            <DeskManagementTable desks={desks} onRefresh={fetch}/>
          </div>
        )}
      </div>
    </div>
  )
}
 