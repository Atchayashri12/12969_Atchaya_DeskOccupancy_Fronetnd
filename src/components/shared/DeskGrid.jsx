import React from 'react'
import DeskSeat from './DeskSeat'
import { ZONES } from '../../utils/constants'
 
export default function DeskGrid({ desks, onDeskClick, showNames = false }) {
  const zones = [...new Set(desks.map(d => d.zone))]
 
  return (
    <div className="office-layout">
      <div className="legend">
        <div className="legend-item"><div className="legend-dot available"/><span>Available</span></div>
        <div className="legend-item"><div className="legend-dot occupied"/><span>Occupied</span></div>
        <div className="legend-item"><div className="legend-dot maintenance"/><span>Maintenance</span></div>
        <div className="legend-item"><div className="legend-dot pending"/><span>Pending</span></div>
      </div>
      {zones.map(zone => (
        <div key={zone}>
          <div className="zone-label">{zone} Zone</div>
          <div className="desk-grid">
            {desks
              .filter(d => d.zone === zone)
              .map(desk => (
                <DeskSeat
                  key={desk.id}
                  desk={desk}
                  onClick={onDeskClick}
                  showName={showNames}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}
 