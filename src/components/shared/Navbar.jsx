import React from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useNotifications } from '../../hooks/useNotifications'
import NotificationPanel from '../employee/NotificationPanel'
import { FiBell, FiLogOut } from 'react-icons/fi'
 
export default function Navbar({ title }) {
  const { user, logout } = useAuth()
  const { unreadCount, setPanelOpen } = useNotifications()
 
  return (
    <>
      <div className="topbar">
        <div className="topbar-title">{title}</div>
        <div className="topbar-actions">
          <div className="notif-bell" onClick={() => setPanelOpen(true)}>
            <FiBell />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </div>
          <div className="user-chip">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase()}</div>
            <span>{user?.name}</span>
          </div>
          <button onClick={logout} className="btn-outline-custom" style={{ padding: '7px 14px', fontSize: 13 }}>
            <FiLogOut style={{ marginRight: 6 }} /> Logout
          </button>
        </div>
      </div>
      <NotificationPanel />
    </>
  )
}
 