import React, { useState, useEffect } from 'react'
import { getCountdownSeconds, formatCountdown } from '../../utils/dateUtils'
 
export default function CountdownTimer({ targetDate, label }) {
  const [secs, setSecs] = useState(() => getCountdownSeconds(targetDate))
 
  useEffect(() => {
    const iv = setInterval(() => {
      setSecs(getCountdownSeconds(targetDate))
    }, 1000)
    return () => clearInterval(iv)
  }, [targetDate])
 
  const isUrgent = secs < 3600
 
  return (
    <div>
      {label && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, textTransform:'uppercase', letterSpacing:'1px', fontWeight:700 }}>{label}</div>}
      <div className={`countdown ${isUrgent ? 'urgent' : ''}`}>
        {secs > 0 ? formatCountdown(secs) : 'EXPIRED'}
      </div>
    </div>
  )
}
 