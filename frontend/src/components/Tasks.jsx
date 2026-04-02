import React from 'react'
import { CheckCircle2, Clock, AlertCircle, Plus, Calendar } from 'lucide-react'

const Tasks = () => {
  const tasks = [
    { id: 1, title: 'Follow up with TechNova', priority: 'High', due: 'Today', status: 'Pending' },
    { id: 2, title: 'Update Q4 Sales Forecast', priority: 'Medium', due: 'Tomorrow', status: 'In Progress' },
    { id: 3, title: 'Client Meeting: CyberDyn', priority: 'High', due: 'Oct 24', status: 'Pending' },
    { id: 4, title: 'Prepare Campaign Asset', priority: 'Low', due: 'Oct 26', status: 'Completed' },
  ]

  const getPriorityColor = (p) => {
    if (p === 'High') return '#ef4444'
    if (p === 'Medium') return '#f59e0b'
    return '#6366f1'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Task Management</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Track goals, deadlines, and operational efficiency</p>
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
          <Plus size={18} /> Create Task
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tasks.map(task => (
            <div key={task.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '1rem 1.5rem', 
              borderRadius: '16px', 
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--glass-border)',
              transition: 'all 0.3s'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ cursor: 'pointer', color: task.status === 'Completed' ? '#10b981' : 'var(--text-muted)' }}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h5 style={{ 
                    fontWeight: '600', 
                    fontSize: '1rem',
                    textDecoration: task.status === 'Completed' ? 'line-through' : 'none',
                    color: task.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-main)'
                  }}>
                    {task.title}
                  </h5>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} /> {task.due}
                    </span>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px',
                      color: getPriorityColor(task.priority),
                      fontWeight: '700',
                      textTransform: 'uppercase'
                    }}>
                      <AlertCircle size={12} /> {task.priority} Priority
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <span style={{ 
                   fontSize: '0.75rem', 
                   padding: '4px 12px', 
                   borderRadius: '20px', 
                   background: task.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)',
                   color: task.status === 'Completed' ? '#10b981' : 'var(--text-muted)'
                 }}>
                   {task.status}
                 </span>
                 <div style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
                   <Clock size={18} />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tasks
