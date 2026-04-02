import React from 'react'
import { Search, Bell, User } from 'lucide-react'

const Navbar = () => {
  return (
    <header style={{ 
      padding: '1rem 2rem', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      background: 'transparent',
      borderBottom: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '400px' }}>
        <div className="glass-panel" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          padding: '8px 16px', 
          gap: '10px',
          width: '100%',
          borderRadius: '30px'
        }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search records, leads, team members..." 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-main)', 
              outline: 'none',
              width: '100%',
              fontSize: '0.9rem'
            }} 
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={20} color="var(--text-muted)" />
          <span style={{ 
            position: 'absolute', 
            top: '-2px', 
            right: '-2px', 
            width: '8px', 
            height: '8px', 
            background: 'var(--secondary)', 
            borderRadius: '50%',
            border: '2px solid var(--bg-dark)'
          }} />
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          padding: '4px 12px',
          borderRadius: '40px',
          cursor: 'pointer'
        }} className="glass-panel">
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.85rem', fontWeight: '600' }}>Alexander Pierce</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Admin</p>
          </div>
          <div style={{ 
            width: '35px', 
            height: '35px', 
            borderRadius: '50%', 
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={20} color="#fff" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
