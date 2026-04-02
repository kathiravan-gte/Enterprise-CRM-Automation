import React, { useState } from 'react'
import Dashboard from './components/Dashboard'
import Customers from './components/Customers'
import Leads from './components/Leads'
import Team from './components/Team'
import Tasks from './components/Tasks'
import Campaigns from './components/Campaigns'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import AIChatbot from './components/AIChatbot'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        
        <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'customers' && <Customers />}
          {activeTab === 'leads' && <Leads />}
          {activeTab === 'campaigns' && <Campaigns />}
          {activeTab === 'tasks' && <Tasks />}
          {activeTab === 'employees' && <Team />}
          {activeTab === 'analytics' && <div className="glass-panel" style={{ padding: '2rem' }}><h2>Full Reports</h2><p>Advanced data visualization for stakeholders.</p></div>}
        </main>
      </div>

      <AIChatbot />
    </div>
  )
}

export default App
