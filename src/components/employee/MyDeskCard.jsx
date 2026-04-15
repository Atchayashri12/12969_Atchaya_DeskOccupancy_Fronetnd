import React from 'react'
import { formatDate } from '../../utils/dateUtils'
import StatusBadge from '../shared/StatusBadge'
import { FiMonitor, FiMapPin, FiClock } from 'react-icons/fi'
 
export default function MyDeskCard({ booking }) {
  if (!booking) return (
    <div className="card-glass" style={{ textAlign: 'center', padding: '36px' }}>
      <FiMonitor style={{ fontSize: 36, color: 'var(--text-muted)', marginBottom: 12 }} />
      <div style={{ color: 'var(--text-muted)' }}>No active desk assigned</div>
    </div>
  )
 
  return (
    <div className="card-glass" style={{ borderTop: '3px solid var(--purple)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 6 }}>
            My Desk
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800 }}>{booking.deskId}</div>
        </div>
        <StatusBadge status={booking.status} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)' }}>
          <FiMapPin /> Floor {booking.floor} · {booking.zone} Zone
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          📅 {formatDate(booking.bookingDate)}
        </div>
        {booking.startTime && booking.endTime && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)' }}>
            <FiClock /> {booking.startTime} – {booking.endTime}
          </div>
        )}
      </div>
    </div>
  )
}
 