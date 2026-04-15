import React from 'react'
import StatusBadge from '../shared/StatusBadge'
import CountdownTimer from '../shared/CountDownTimer'
import { addHours } from 'date-fns'
import { formatDateTime } from '../../utils/dateUtils'
 
export default function BookingStatusCard({ booking }) {
  if (!booking) return null
  const slaDeadline = addHours(new Date(booking.createdAt), 12)
 
  return (
    <div className="card-glass">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>
            Booking #{booking.id}
          </h4>
          {booking.startTime && booking.endTime && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              🕐 {booking.startTime} – {booking.endTime}
            </div>
          )}
        </div>
        <StatusBadge status={booking.status} />
      </div>
 
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot completed" />
          <div className="timeline-label">Request Submitted</div>
          <div className="timeline-time">{formatDateTime(booking.createdAt)}</div>
        </div>
        <div className="timeline-item">
          <div className={`timeline-dot ${booking.status === 'PENDING' ? 'active' : booking.status === 'APPROVED' ? 'completed' : 'rejected'}`} />
          <div className="timeline-label">Admin Review</div>
          {booking.status === 'PENDING' && (
            <CountdownTimer targetDate={slaDeadline} label="SLA Deadline" />
          )}
          {booking.status !== 'PENDING' && (
            <div className="timeline-time">{booking.respondedAt ? formatDateTime(booking.respondedAt) : '—'}</div>
          )}
        </div>
        {booking.status === 'REJECTED' && booking.rejectionReason && (
          <div className="timeline-item">
            <div className="timeline-dot rejected" />
            <div className="timeline-label">Rejection Reason</div>
            <div className="timeline-time">{booking.rejectionReason}</div>
          </div>
        )}
        {booking.status === 'APPROVED' && (
          <div className="timeline-item">
            <div className="timeline-dot completed" />
            <div className="timeline-label">Desk Assigned — {booking.deskId}</div>
            <div className="timeline-time">Approved ✓</div>
          </div>
        )}
      </div>
    </div>
  )
}
 