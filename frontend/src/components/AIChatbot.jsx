import React, { useState } from 'react'
import { MessageSquareCode, Send, X, Bot } from 'lucide-react'

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your CRM Assistant. How can I help you today?' }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { role: 'user', text: input }])
    setInput('')
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: "Analyzing system data... I recommend following up with Apple Inc. as their lead score just increased." }])
    }, 1000)
  }

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '18px', 
            background: 'var(--accent-gradient)', 
            border: 'none', 
            color: '#fff', 
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <MessageSquareCode size={28} />
        </button>
      ) : (
        <div className="glass-panel" style={{ 
          width: '350px', 
          height: '500px', 
          display: 'flex', 
          flexDirection: 'column',
          backdropFilter: 'blur(20px)',
          background: 'rgba(15, 23, 42, 0.9)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
          <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '6px', borderRadius: '8px', background: 'var(--accent-gradient)' }}>
                <Bot size={18} color="#fff" />
              </div>
              <p style={{ fontWeight: '600' }}>AI CRM Assistant</p>
            </div>
            <X size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
          </div>

          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ 
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                padding: '10px 14px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                background: m.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                color: m.role === 'user' ? '#fff' : 'var(--text-main)'
              }}>
                {m.text}
              </div>
            ))}
          </div>

          <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything..."
              style={{ 
                flex: 1, 
                background: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--glass-border)', 
                borderRadius: '8px', 
                padding: '10px', 
                color: '#fff',
                outline: 'none'
              }}
            />
            <button 
              onClick={handleSend}
              style={{ padding: '10px', background: 'var(--accent-gradient)', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AIChatbot
