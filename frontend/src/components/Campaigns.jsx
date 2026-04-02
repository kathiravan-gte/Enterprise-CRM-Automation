import React from 'react'
import { Megaphone, TrendingUp, BarChart, DollarSign, Target } from 'lucide-react'

const Campaigns = () => {
  const campaigns = [
    { id: 1, name: 'Holiday Blitz 2024', budget: '$15,000', leads: 420, roi: '+24%', status: 'Active' },
    { id: 2, name: 'Q4 Tech Webinar', budget: '$4,200', leads: 128, roi: '+18%', status: 'Active' },
    { id: 3, name: 'Email Outreach: SMEs', budget: '$1,500', leads: 84, roi: '+12%', status: 'Paused' },
    { id: 4, name: 'Paid Ads - Enterprise', budget: '$12,000', leads: 156, roi: '+32%', status: 'Completed' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Marketing Campaigns</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Track performance across all acquisition channels</p>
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
          <Megaphone size={18} /> Launch New Campaign
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '1.5rem' }}>
        {campaigns.map(c => (
          <div key={c.id} className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h4 style={{ fontWeight: '700', fontSize: '1.2rem' }}>{c.name}</h4>
              <span style={{ 
                fontSize: '0.75rem', 
                padding: '4px 12px', 
                borderRadius: '20px', 
                background: c.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)',
                color: c.status === 'Active' ? '#10b981' : 'var(--text-muted)',
                fontWeight: '600'
              }}>
                {c.status}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>BUDGET</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700' }}>
                  <DollarSign size={14} color="#10b981" /> {c.budget}
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>LEADS GENERATED</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700' }}>
                   <Target size={14} color="#6366f1" /> {c.leads}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <TrendingUp size={18} color="#10b981" />
                 <span style={{ fontWeight: '700', color: '#10b981' }}>{c.roi} ROI</span>
               </div>
               <button style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  color: 'var(--primary)', 
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
               }}>
                 Full Insights <BarChart size={14} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Campaigns
