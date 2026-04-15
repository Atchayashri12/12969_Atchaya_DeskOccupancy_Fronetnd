import React from 'react'
import { useNotifications } from '../../hooks/useNotifications'
import { formatDateTime } from '../../utils/dateUtils'
import { FiX, FiCheck } from 'react-icons/fi'
 
export default function NotificationPanel() {
  const { notifications, panelOpen, setPanelOpen, readAll } = useNotifications()
 
  return (
    <div className={`notif-panel ${panelOpen ? 'open' : ''}`}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700 }}>Notifications</h3>
        <div style={{ display:'flex', gap:10 }}>
          <button className="btn-outline-custom" style={{ padding:'5px 12px', fontSize:12 }} onClick={readAll}>
            <FiCheck style={{ marginRight:4 }}/>Mark all read
          </button>
          <button className="btn-outline-custom" style={{ padding:'5px 10px' }} onClick={() => setPanelOpen(false)}>
            <FiX/>
          </button>
        </div>
      </div>
      {notifications.length === 0 && (
        <div style={{ textAlign:'center', color:'var(--text-muted)', padding:'40px 0' }}>No notifications yet</div>
      )}
      {notifications.map(n => (
        <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
          <div className="notif-item-title">{n.title}</div>
          <div className="notif-item-body">{n.message}</div>
          <div className="notif-item-time">{formatDateTime(n.createdAt)}</div>
        </div>
      ))}
    </div>
  )
}
 