import React, { useState } from 'react'
import DeskSeat from '../shared/DeskSeat'
import ReassignmentModal from './ReassignmentModal'
 
export default function LiveOfficeView({ desks, bookings, onRefresh }) {
  const [reassignTarget, setReassignTarget] = useState(null)
 
  const enrichedDesks = desks.map(d => {
    const booking = bookings.find(b => b.deskId === d.deskId && b.status === 'APPROVED')
    return { ...d, occupiedBy: booking?.employeeName, bookingId: booking?.id }
  })
 
  const zones = [...new Set(enrichedDesks.map(d => d.zone))]
 
  return (
    <>
      <div className="office-layout">
        <div className="legend" style={{ marginBottom:20 }}>
          <div className="legend-item"><div className="legend-dot available"/>Available</div>
          <div className="legend-item"><div className="legend-dot occupied"/>Occupied</div>
          <div className="legend-item"><div className="legend-dot maintenance"/>Maintenance</div>
        </div>
        {zones.map(zone => (
          <div key={zone}>
            <div className="zone-label">{zone} Zone</div>
            <div className="desk-grid">
              {enrichedDesks
                .filter(d => d.zone === zone)
                .map(desk => (
                  <div key={desk.id} style={{ position:'relative' }}>
                    <DeskSeat desk={desk} showName={true}/>
                    {desk.status === 'OCCUPIED' && (
                      <div
                        style={{ position:'absolute', bottom:-8, left:'50%', transform:'translateX(-50%)', fontSize:9, background:'var(--purple)', color:'#fff', borderRadius:4, padding:'2px 6px', cursor:'pointer', whiteSpace:'nowrap', fontWeight:700 }}
                        onClick={() => setReassignTarget({ id: desk.bookingId, deskId: desk.deskId, employeeName: desk.occupiedBy })}
                      >
                        REASSIGN
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
 
      {reassignTarget && (
        <ReassignmentModal
          booking={reassignTarget}
          onClose={() => setReassignTarget(null)}
          onRefresh={onRefresh}
        />
      )}
    </>
  )
}
 