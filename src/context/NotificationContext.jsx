import React, { createContext, useState, useEffect, useCallback } from 'react'
import { getNotifications, markAllAsRead, getUnreadCount } from '../services/notificationService'
import { useWebSocket } from '../hooks/useWebSocket'
 
export const NotificationContext = createContext(null)
 
export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [panelOpen, setPanelOpen] = useState(false)
  const { subscribe } = useWebSocket()
 
  const fetchNotifications = useCallback(async () => {
    try {
      const data = await getNotifications()
      setNotifications(data)
      setUnreadCount(data.filter(n => !n.read).length)
    } catch {}
  }, [])
 
  useEffect(() => { fetchNotifications() }, [fetchNotifications])
 
  useEffect(() => {
    const unsub = subscribe('NOTIFICATION', (notif) => {
      setNotifications(prev => [notif, ...prev])
      setUnreadCount(prev => prev + 1)
    })
    return unsub
  }, [subscribe])
 
  const readAll = async () => {
    await markAllAsRead()
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    setUnreadCount(0)
  }
 
  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, panelOpen, setPanelOpen, readAll, refetch: fetchNotifications }}>
      {children}
    </NotificationContext.Provider>
  )
}
 