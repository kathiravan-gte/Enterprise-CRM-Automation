import React, { useState } from 'react'
import { Plus, MoreHorizontal, Search, Filter, Mail, Phone, Building2 } from 'lucide-react'

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('')
  
  // Mock data for display
  const customers = [
    { id: 1, name: 'Ava Montgomery', email: 'ava.m@technova.com', phone: '+1 555-0123', company: 'TechNova Solutions', type: 'Enterprise', joined: '2024-03-12' },
    { id: 2, name: 'Lucas Thorne', email: 'lucas@cyberdyn.co', phone: '+1 555-0198', company: 'CyberDyn Corp', type: 'SME', joined: '2024-03-15' },
    { id: 3, name: 'Sophia Chen', email: 's.chen@cloudscape.net', phone: '+1 555-0144', company: 'CloudScape', type: 'Startup', joined: '2024-03-18' },
    { id: 4, name: 'Ethan Hunt', email: 'mission@impossible.org', phone: '+1 555-0101', company: 'IMF Security', type: 'Enterprise', joined: '2024-03-20' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Customer Database</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Manage and analyze your high-value enterprise relationships</p>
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
          <Plus size={18} /> Add New Customer
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="glass-panel" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 1rem', borderRadius: '10px' }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Search by name, company, or email..." 
              style={{ background: 'transparent', border: 'none', color: '#fff', padding: '10px', width: '100%', outline: 'none' }}
            />
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 1.25rem', borderRadius: '10px', border: '1px solid var(--glass-border)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <Filter size={16} /> Filters
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem' }}>CUSTOMER</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem' }}>COMPANY</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem' }}>TYPE</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem' }}>JOINED</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.85rem', textAlign: 'right' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.3s' }}>
                  <td style={{ padding: '1.25rem 1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: '600' }}>{c.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.email}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                      <Building2 size={14} color="var(--primary)" /> {c.company}
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '4px 8px', 
                      borderRadius: '6px', 
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-muted)',
                      border: '1px solid var(--glass-border)'
                    }}>
                      {c.type}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{c.joined}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Mail size={16} /></button>
                      <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Phone size={16} /></button>
                      <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><MoreHorizontal size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Customers
