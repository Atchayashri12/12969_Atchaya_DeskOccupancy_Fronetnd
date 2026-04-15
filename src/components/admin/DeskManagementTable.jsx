import React, { useState } from 'react'
import StatusBadge from '../shared/StatusBadge'
import { createDesk, updateDesk, deleteDesk } from '../../services/deskService'
import toast from 'react-hot-toast'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
 
const emptyDesk = { deskId:'', floor:'', zone:'OPEN', status:'AVAILABLE' }
 
export default function DeskManagementTable({ desks, onRefresh }) {
  const [modal, setModal] = useState(null) // null | 'add' | 'edit'
  const [form, setForm] = useState(emptyDesk)
  const [editId, setEditId] = useState(null)
 
  const openAdd  = ()     => { setForm(emptyDesk); setModal('add') }
  const openEdit = (desk) => { setForm(desk); setEditId(desk.id); setModal('edit') }
  const closeModal = ()   => { setModal(null); setEditId(null) }
 
  const handleSubmit = async () => {
    try {
      if (modal === 'add') { await createDesk(form); toast.success('Desk created!') }
      else                 { await updateDesk(editId, form); toast.success('Desk updated!') }
      closeModal(); onRefresh()
    } catch { toast.error('Operation failed') }
  }
 
  const handleDelete = async (id) => {
    if (!confirm('Delete this desk?')) return
    try { await deleteDesk(id); toast.success('Desk deleted'); onRefresh() }
    catch { toast.error('Delete failed') }
  }
 
  return (
    <>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <button className="btn-primary-custom" onClick={openAdd}><FiPlus/> Add Desk</button>
      </div>
      <div style={{ overflowX:'auto' }}>
        <table className="table-custom">
          <thead>
            <tr><th>Desk ID</th><th>Floor</th><th>Zone</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {desks.map(d => (
              <tr key={d.id}>
                <td style={{ fontFamily:'var(--font-display)', fontWeight:700 }}>{d.deskId}</td>
                <td>Floor {d.floor}</td>
                <td>{d.zone}</td>
                <td><StatusBadge status={d.status}/></td>
                <td>
                  <div style={{ display:'flex', gap:8 }}>
                    <button className="btn-outline-custom" style={{ padding:'6px 12px', fontSize:12 }} onClick={() => openEdit(d)}>
                      <FiEdit2/>
                    </button>
                    <button className="btn-danger-custom" style={{ padding:'6px 12px', fontSize:12 }} onClick={() => handleDelete(d.id)}>
                      <FiTrash2/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      {modal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">{modal === 'add' ? 'Add New Desk' : 'Edit Desk'}</div>
            {['deskId','floor'].map(field => (
              <div key={field} style={{ marginBottom:16 }}>
                <label className="form-label-custom">{field === 'deskId' ? 'Desk ID' : 'Floor'}</label>
                <input className="form-control-custom" value={form[field]} onChange={e => setForm({...form,[field]:e.target.value})} placeholder={field}/>
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <label className="form-label-custom">Zone</label>
              <select className="form-control-custom" value={form.zone} onChange={e => setForm({...form,zone:e.target.value})}>
                {['OPEN','QUIET','MEETING','TEAM'].map(z => <option key={z}>{z}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:20 }}>
              <label className="form-label-custom">Status</label>
              <select className="form-control-custom" value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                {['AVAILABLE','OCCUPIED','MAINTENANCE'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ display:'flex', gap:12 }}>
              <button className="btn-primary-custom" onClick={handleSubmit}>Save</button>
              <button className="btn-outline-custom" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
