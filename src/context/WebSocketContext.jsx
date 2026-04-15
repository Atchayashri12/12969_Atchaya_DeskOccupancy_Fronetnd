import React, { createContext, useEffect, useRef, useState } from 'react'
import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { WS_URL } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

export const WebSocketContext = createContext(null)

export function WebSocketProvider({ children }) {
  const { token } = useAuth()
  const [connected, setConnected] = useState(false)
  const clientRef = useRef(null)
  const listenersRef = useRef({})

  useEffect(() => {
    if (!token) return

    const client = new Client({
      webSocketFactory: () => new SockJS(WS_URL),   // ✅ FIX HERE
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,

      onConnect: () => {
        setConnected(true)

        client.subscribe('/topic/desks', (msg) => {
          trigger('DESK_UPDATED', JSON.parse(msg.body))
        })

        client.subscribe('/user/queue/notifications', (msg) => {
          trigger('NOTIFICATION', JSON.parse(msg.body))
        })
      },

      onDisconnect: () => setConnected(false),
      onStompError: (frame) => {
        console.error('STOMP error', frame)
        setConnected(false)
      },
    })

    client.activate()
    clientRef.current = client

    return () => {
      client.deactivate()
    }
  }, [token])

  const subscribe = (event, cb) => {
    if (!listenersRef.current[event]) {
      listenersRef.current[event] = []
    }
    listenersRef.current[event].push(cb)

    return () => {
      listenersRef.current[event] =
        listenersRef.current[event].filter(fn => fn !== cb)
    }
  }

  const trigger = (event, data) => {
    (listenersRef.current[event] || []).forEach(fn => fn(data))
  }

  const send = (destination, body) => {
    if (clientRef.current?.connected) {
      clientRef.current.publish({
        destination,
        body: JSON.stringify(body),
      })
    }
  }

  return (
    <WebSocketContext.Provider value={{ connected, subscribe, send }}>
      {children}
    </WebSocketContext.Provider>
  )
}