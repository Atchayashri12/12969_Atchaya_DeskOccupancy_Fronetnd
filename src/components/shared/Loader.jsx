import React from 'react'
 
export default function Loader({ text = 'Loading...' }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'60px', gap:'16px' }}>
      <div style={{
        width: 40, height: 40,
        border: '3px solid rgba(151,36,126,0.2)',
        borderTop: '3px solid #97247e',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{text}</span>
    </div>
  )
}
 