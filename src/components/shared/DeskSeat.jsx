import React, { useState } from 'react'
 
export default function DeskSeat({ desk, onClick, showName = false }) {
  const [hovered, setHovered] = useState(false)
  const status = desk.status?.toLowerCase()
 
  const icons = {
    available: '✓', occupied: '●', maintenance: '⚙', pending: '⏳'
  }
 
  const handleClick = () => {
    if (status === 'available') onClick?.(desk)
  }
 
  return (
    <div
      className={`desk-seat ${status}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={status !== 'available' ? desk.occupiedBy || status : 'Click to book'}
    >
      {hovered && status !== 'available' && (
        <div className="desk-tooltip">
          {status === 'occupied'
            ? showName && desk.occupiedBy ? desk.occupiedBy : 'Booked'
            : status === 'maintenance' ? 'Under Maintenance'
            : status === 'pending' ? 'Pending Approval'
            : desk.deskId}
        </div>
      )}
      <span className="desk-icon">{icons[status] || '?'}</span>
      <span className="desk-id">{desk.deskId}</span>
    </div>
  )
}
 