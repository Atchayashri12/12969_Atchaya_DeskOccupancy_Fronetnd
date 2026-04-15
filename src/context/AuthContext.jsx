import React, { createContext, useState, useEffect, useCallback } from 'react'
import { login as loginApi, logout as logoutApi } from '../services/authService'
 
export const AuthContext = createContext(null)
 
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(false)
 
  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      const data = await loginApi(email, password)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      setToken(data.token)
      setUser(data.user)
      return data.user
    } finally {
      setLoading(false)
    }
  }, [])
 
  const logout = useCallback(() => {
    logoutApi()
    setToken(null)
    setUser(null)
  }, [])
 
  const isAdmin    = user?.role === 'ADMIN'
  const isEmployee = user?.role === 'EMPLOYEE'
 
  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAdmin, isEmployee }}>
      {children}
    </AuthContext.Provider>
  )
}
 