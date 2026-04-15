import React, { useState } from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import Navbar from '../../components/shared/Navbar'
import { createUser } from '../../services/userService'
import toast from 'react-hot-toast'
import { FiUserPlus } from 'react-icons/fi'
 
export default function AdminUserManagement() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'EMPLOYEE' })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
 
  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password || form.password.length < 6) e.password = 'Minimum 6 characters'
    return e
  }
 
  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setErrors({})
    setSubmitting(true)
    try {
      await createUser(form)
      toast.success(`${form.role === 'ADMIN' ? 'Admin' : 'Employee'} account created for ${form.name}!`)
      setForm({ name: '', email: '', password: '', role: 'EMPLOYEE' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user')
    } finally {
      setSubmitting(false)
    }
  }
 
  const field = (key, label, type = 'text', placeholder = '') => (
    <div style={{ marginBottom: 16 }}>
      <label className="form-label-custom">{label}</label>
      <input
        type={type}
        className="form-control-custom"
        value={form[key]}
        onChange={e => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
      />
      {errors[key] && <div style={{ color: 'var(--red)', fontSize: 12, marginTop: 4 }}>{errors[key]}</div>}
    </div>
  )
 
  return (
    <div className="app-layout">
      <AdminSidebar />
      <div className="main-content">
        <Navbar title="User Management" />
        <div className="page-title">Create Employee Account</div>
        <div className="page-subtitle">Add new employees or admin users to the system</div>
 
        <div className="card-glass" style={{ maxWidth: 500 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>
            <FiUserPlus style={{ marginRight: 8 }} />New User
          </div>
 
          {field('name', 'Full Name', 'text', 'Jane Smith')}
          {field('email', 'Email Address', 'email', 'jane@company.com')}
          {field('password', 'Password', 'password', 'Min. 6 characters')}
 
          <div style={{ marginBottom: 20 }}>
            <label className="form-label-custom">Role</label>
            <select
              className="form-control-custom"
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
 
          <button
            className="btn-primary-custom"
            onClick={handleSubmit}
            disabled={submitting}
            style={{ width: '100%', justifyContent: 'center', padding: 14 }}
          >
            {submitting ? 'Creating...' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  )
}
 