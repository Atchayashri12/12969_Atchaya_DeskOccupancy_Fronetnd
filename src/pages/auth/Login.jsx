import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import toast from 'react-hot-toast'
 
export default function Login() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
 
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const user = await login(form.email, form.password)
      toast.success(`Welcome back, ${user.name}!`)
      navigate(user.role === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    }
  }
 
  return (
    <div className="login-page">
      <div className="login-bg-orb one"/>
      <div className="login-bg-orb two"/>
      <div className="login-card">
        <div className="login-logo">Desk<span>Sync</span></div>
        <div className="login-subtitle">Hybrid Office Booking Platform</div>
 
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:16 }}>
            <label className="form-label-custom">Email Address</label>
            <input
              type="email"
              className="form-control-custom"
              placeholder="you@company.com"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required
            />
          </div>
          <div style={{ marginBottom:24 }}>
            <label className="form-label-custom">Password</label>
            <input
              type="password"
              className="form-control-custom"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              required
            />
          </div>
          {error && (
            <div style={{ background:'rgba(224,25,80,0.12)', border:'1px solid rgba(224,25,80,0.3)', borderRadius:8, padding:'10px 14px', fontSize:13, color:'var(--red)', marginBottom:16 }}>
              {error}
            </div>
          )}
          <button type="submit" className="btn-primary-custom" style={{ width:'100%', justifyContent:'center', padding:'14px' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
 
        <div style={{ marginTop:28, padding:'16px', background:'var(--bg-card2)', borderRadius:10, fontSize:12, color:'var(--text-muted)' }}>
          
        </div>
      </div>
    </div>
  )
}
