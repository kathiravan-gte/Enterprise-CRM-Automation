import React from 'react'
import { TrendingUp, Users, Target, DollarSign, ArrowUpRight, MessageSquareCode } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const data = [
  { name: 'Mon', leads: 4000, revenue: 2400 },
  { name: 'Tue', leads: 3000, revenue: 1398 },
  { name: 'Wed', leads: 2000, revenue: 9800 },
  { name: 'Thu', leads: 2780, revenue: 3908 },
  { name: 'Fri', leads: 1890, revenue: 4800 },
  { name: 'Sat', leads: 2390, revenue: 3800 },
  { name: 'Sun', leads: 3490, revenue: 4300 },
]

const StatCard = ({ title, value, change, icon, color }) => (
  <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', flex: 1 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
      <div style={{ 
        width: '45px', 
        height: '45px', 
        borderRadius: '12px', 
        background: `${color}20`, 
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </div>
      <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600' }}>
        <ArrowUpRight size={16} /> {change}
      </div>
    </div>
    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>{title}</p>
    <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{value}</h3>
  </div>
)

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Organization Overview</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>AI-driven insights for today's performance</p>
        </div>
        <button style={{ 
          background: 'var(--accent-gradient)', 
          border: 'none', 
          color: '#fff', 
          padding: '12px 24px', 
          borderRadius: '12px', 
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          Generate AI Report
        </button>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <StatCard title="Total Customers" value="1,284" change="+12%" icon={<Users size={24}/>} color="#6366f1" />
        <StatCard title="Active Leads" value="482" change="+18%" icon={<Target size={24}/>} color="#ec4899" />
        <StatCard title="Monthly Revenue" value="$84,200" change="+8%" icon={<DollarSign size={24}/>} color="#10b981" />
        <StatCard title="Conversion Rate" value="24.3%" change="+2%" icon={<TrendingUp size={24}/>} color="#a855f7" />
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', height: '400px' }}>
        <div className="glass-panel" style={{ flex: 2, padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>Sales & Lead Analytics</h4>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="leads" stroke="#6366f1" fillOpacity={1} fill="url(#colorLeads)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>AI Assistant Actions</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', borderLeft: '4px solid #6366f1' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>Lead Scoring Recommendation</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Found 12 high-priority leads likely to close this week.</p>
            </div>
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', borderLeft: '4px solid #ec4899' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>Meeting Smart-Schedule</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>3 follow-ups scheduled based on client activity patterns.</p>
            </div>
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', borderLeft: '4px solid #10b981' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>Growth Insight</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tech sector leads have increased by 22% this month.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
