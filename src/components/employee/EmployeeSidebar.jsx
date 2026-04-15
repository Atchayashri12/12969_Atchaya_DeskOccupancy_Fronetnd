import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiGrid, FiMap, FiClipboard, FiLogOut, FiRefreshCw } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
 
const links = [
  { to: '/employee/dashboard',     icon: FiGrid,       label: 'Dashboard' },
  { to: '/employee/layout',        icon: FiMap,        label: 'Office Layout' },
  { to: '/employee/booking-status',icon: FiClipboard,  label: 'My Bookings' },
  { to: '/employee/desk-change',   icon: FiRefreshCw,  label: 'Request Desk Change' },
]
 
export default function EmployeeSidebar() {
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
 