import React, { useState, useEffect } from 'react'
import { getAllDesks } from '../../services/deskService'
import { reassignDesk } from '../../services/bookingService'
import toast from 'react-hot-toast'
 
export default function ReassignmentModal({ booking, onClose, onRefresh }) {
  const [desks, setDesks] = useState([])
  const [newDeskId, setNewDeskId] = useState('')
 
  useEffect(() => {
    getAllDesks().then(d => setDesks(d.filter(dk => dk.status === 'AVAILABLE' && dk.deskId !== booking.deskId)))
  }, [booking.deskId])
 
  const handleReassign = async () => {
    if (!newDeskId) { toast.error('Select a desk'); return }
    try {
      await reassignDesk({ bookingId: booking.id, newDeskId })
      toast.success('Desk reassigned!')
      onRefresh(); onClose()
    } catch { toast.error('Reassignment failed') }
  }
 
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-title">Reassign Desk</div>
        <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:24, background:'var(--bg-card2)', borderRadius:10, padding:16 }}>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:4 }}>CURRENT</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800, color:'var(--red)' }}>{booking.deskId}</div>
          </div>
          <div style={{ flex:1, textAlign:'center', fontSize:24 }}>→</div>
          <div style={{ textAlign:'center', flex:1 }}>
            <div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:4 }}>NEW DESK</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800, color:'var(--available)' }}>
              {newDeskId || '—'}
            </div>
          </div>
        </div>
        <label className="form-label-custom">Select Available Desk</label>
        <select className="form-control-custom" style={{ marginBottom:20 }} value={newDeskId} onChange={e => setNewDeskId(e.target.value)}>
          <option value="">— Choose a desk —</option>
          {desks.map(d => <option key={d.id} value={d.deskId}>{d.deskId} · {d.zone} · Floor {d.floor}</option>)}
        </select>
        <div style={{ display:'flex', gap:12 }}>
          <button className="btn-primary-custom" onClick={handleReassign}>Confirm Reassign</button>
          <button className="btn-outline-custom" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
 