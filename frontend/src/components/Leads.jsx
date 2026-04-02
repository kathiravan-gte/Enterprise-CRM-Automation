import React from 'react'
import { Plus, Zap, TrendingUp, UserPlus, Clock, ArrowRight } from 'lucide-react'

const Leads = () => {
  const leads = [
    { id: 1, name: 'Project Titan', customer: 'Global Shippers', score: 92, status: 'Qualified', value: '$45,000', assigned: 'Alexander P.' },
    { id: 2, name: 'Enterprise License', customer: 'Nexus Labs', score: 84, status: 'Contacted', value: '$12,500', assigned: 'Sarah K.' },
    { id: 3, name: 'Consulting Engagement', customer: 'Aero Dynamics', score: 67, status: 'New', value: '$8,200', assigned: 'Mark R.' },
    { id: 4, name: 'Product Trial Build', customer: 'BioSync', score: 45, status: 'New', value: '$2,400', assigned: 'Unassigned' },
  ]

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Lead Funnel</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Track sales opportunities and AI-driven conversion probability</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'transparent', color: '#fff', fontWeight: '600', cursor: 'pointer' }}>
            Import Leads
          </button>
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
            <UserPlus size={18} /> New Lead
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {['New', 'Contacted', 'Qualified', 'Closed'].map((step, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1rem', borderTop: `4px solid ${i === 0 ? '#6366f1' : i === 1 ? '#a855f7' : i === 2 ? '#ec4899' : '#10b981'}` }}>
            <p style={{ fontWeight: '700', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}>
              {step.toUpperCase()} <span style={{ color: 'var(--text-muted)' }}>{leads.filter(l => l.status === step).length || 0}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h4 style={{ fontWeight: '600' }}>Active Pipeline</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem' }}>
             <Clock size={14} /> Last updated: Just now
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {leads.map((lead) => (
            <div key={lead.id} className="glass-panel" style={{ 
              padding: '1.25rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--glass-border)',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                <div style={{ 
                  width: '50px', 
                  height: '500px', 
                  maxHeight: '50px',
                  borderRadius: '12px', 
                  background: 'var(--bg-dark)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  border: `2px solid ${getScoreColor(lead.score)}`,
                  position: 'relative'
                }}>
                   <span style={{ fontSize: '0.85rem', fontWeight: '700', color: getScoreColor(lead.score) }}>{lead.score}</span>
                   <Zap size={10} style={{ position: 'absolute', top: '-4px', right: '-4px' }} fill={getScoreColor(lead.score)} color={getScoreColor(lead.score)} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h5 style={{ fontWeight: '600', fontSize: '1rem' }}>{lead.name}</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{lead.customer} • Assigned to {lead.assigned}</p>
                </div>

                <div style={{ width: '120px' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Value</p>
                  <p style={{ fontWeight: '600' }}>{lead.value}</p>
                </div>

                <div style={{ width: '120px' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</p>
                  <p style={{ fontWeight: '500', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {lead.status}
                  </p>
                </div>
              </div>

              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--glass)', color: 'var(--text-muted)' }}>
                <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Leads
