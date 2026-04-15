import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiGrid, FiList, FiMonitor, FiBarChart2,
  FiFileText, FiLogOut, FiActivity, FiRefreshCw, FiUsers
} from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
 
const links = [
  { to: '/admin/dashboard',            icon: FiGrid,       label: 'Dashboard' },
  { to: '/admin/requests',             icon: FiList,       label: 'Booking Requests' },
  { to: '/admin/desk-change-requests', icon: FiRefreshCw,  label: 'Desk Changes' },
  { to: '/admin/desks',                icon: FiMonitor,    label: 'Desk Management' },
  { to: '/admin/live-view',            icon: FiActivity,   label: 'Live View' },
  { to: '/admin/reports',              icon: FiBarChart2,  label: 'Reports' },
  { to: '/admin/audit-logs',           icon: FiFileText,   label: 'Audit Logs' },
  { to: '/admin/users',                icon: FiUsers,      label: 'Users' },
]
 
export default function AdminSidebar() {
  const { logout } = useAuth()
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Desk<span>Sync</span></div>
      <nav className="sidebar-nav">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Icon /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <button className="sidebar-logout" onClick={logout}>
        <FiLogOut /><span>Logout</span>
      </button>
    </aside>
  )
}
 