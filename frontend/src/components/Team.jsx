import React from 'react'
import { UserPlus, Shield, Mail, Phone, MoreVertical } from 'lucide-react'

const Team = () => {
  const members = [
    { id: 1, name: 'Alexander Pierce', role: 'Admin', email: 'alex@crm.com', status: 'Active', phone: '+1 555-0101' },
    { id: 2, name: 'Sarah Jenkins', role: 'Manager', email: 'sarah.j@crm.com', status: 'On Leave', phone: '+1 555-0102' },
    { id: 3, name: 'Mark Roberts', role: 'Employee', email: 'mark.r@crm.com', status: 'Active', phone: '+1 555-0103' },
    { id: 4, name: 'Elena Gilbert', role: 'Employee', email: 'elena.g@crm.com', status: 'Active', phone: '+1 555-0104' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Team Management</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Manage roles and permissions for your organization's staff</p>
        </div>
        <button style={{ 
          background: 'var(--accent-gradient)', 
          border: 'none', 
          color: '#fff', 
          padding: '12px 24px', 
          borderRadius: '12px', 
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <UserPlus size={18} /> Add Team Member
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {members.map(member => (
          <div key={member.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <MoreVertical size={18} />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#fff'
              }}>
                {member.name.charAt(0)}
              </div>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '1.1rem' }}>{member.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <Shield size={14} /> {member.role}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <Mail size={16} /> {member.email}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <Phone size={16} /> {member.phone}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ 
                fontSize: '0.7rem', 
                padding: '4px 10px', 
                borderRadius: '20px', 
                background: member.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                color: member.status === 'Active' ? '#10b981' : '#f59e0b',
                fontWeight: '600'
              }}>
                {member.status}
              </span>
              <button style={{ 
                background: 'transparent', 
                border: '1px solid var(--glass-border)', 
                color: '#fff', 
                padding: '6px 12px', 
                borderRadius: '8px', 
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}>
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team
