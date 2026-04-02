import React from 'react'
import { LayoutDashboard, Users, UserCheck, BarChart3, Settings, Rocket, HelpCircle, Megaphone, CheckSquare } from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'customers', icon: <Users size={20} />, label: 'Customers' },
    { id: 'leads', icon: <Rocket size={20} />, label: 'Lead Funnel' },
    { id: 'campaigns', icon: <Megaphone size={20} />, label: 'Campaigns' },
    { id: 'tasks', icon: <CheckSquare size={20} />, label: 'Tasks' },
    { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
    { id: 'employees', icon: <UserCheck size={20} />, label: 'Team' },
  ]

  return (
    <div className="glass-panel" style={{ 
      width: '260px', 
      margin: '1rem', 
      height: 'calc(100vh - 2rem)', 
      display: 'flex', 
      flexDirection: 'column',
      padding: '1.5rem',
      position: 'sticky',
      top: '1rem'
    }}>
      <div style={{ marginBottom: '2.5rem', paddingLeft: '0.5rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', letterSpacing: '-0.5px' }}>CRM AUTO</h1>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Enterprise Intelligence</p>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === item.id ? 'var(--accent-gradient)' : 'transparent',
              color: activeTab === item.id ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textAlign: 'left',
              fontWeight: activeTab === item.id ? '600' : '400'
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', cursor: 'pointer' }}>
          <Settings size={20} /> Settings
        </button>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', cursor: 'pointer' }}>
          <HelpCircle size={20} /> Support
        </button>
      </div>
    </div>
  )
}

export default Sidebar
