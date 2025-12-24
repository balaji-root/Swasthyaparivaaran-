'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Send, Paperclip, Loader2 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'

export default function CompanionPage() {
  const router = useRouter()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello there! I'm Swasthyaparivaaran, your AI companion and mental health friend. I'm here to listen, support, and chat with you about anything on your mind. How are you feeling today?",
      timestamp: new Date(),
      avatar: '🌙'
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date(),
      avatar: '👤'
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)
    setIsLoading(true)

    try {
      const response = await fetch('/api/companion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: inputMessage.trim(),
          conversationHistory: messages.map(msg => ({
            role: msg.type === 'user' ? 'user' : 'assistant',
            content: msg.content
          }))
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: data.response,
        timestamp: new Date(),
        avatar: '🌙'
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment. In the meantime, remember that you're doing great, and it's okay to take a break. 💙",
        timestamp: new Date(),
        avatar: '🌙'
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const quickReplies = [
    "I'm feeling anxious today",
    "Can you help me relax?",
    "I need someone to talk to",
    "How can I improve my mood?",
    "I'm feeling overwhelmed"
  ]

  const handleQuickReply = (reply) => {
    setInputMessage(reply)
    setTimeout(() => handleSendMessage(), 100)
  }

  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-20 md:pt-24 pb-4 md:pb-6 h-screen flex flex-col">

        {/* Chat Canvas - full screen without box */}
        <div className="flex flex-col flex-1 overflow-hidden glass-card">
          {/* Chat Header */}
          <div className="px-4 md:px-6 py-4 border-b border-default">
            <h2 className="text-lg font-semibold text-default">Chat with Swasthyaparivaaran</h2>
            <p className="text-sm text-muted">Your compassionate AI mental health companion</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-area">
            <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start max-w-full ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Hide avatars for a cleaner look */}
                  <div className="sr-only">{message.avatar}</div>
                  <div className={message.type === 'user' ? 'message-user' : 'message-ai'}>
                    <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    <p className="text-xs mt-2 opacity-70">{formatTime(message.timestamp)}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start">
                  <div className="message-ai">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 bg-[var(--primary-teal)] rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-[var(--primary-teal)] rounded-full animate-bounce-delayed-1"></div>
                      <div className="w-2 h-2 bg-[var(--primary-teal)] rounded-full animate-bounce-delayed-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            </div>
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div className="px-4 md:px-6 pb-4">
            <div className="max-w-4xl mx-auto flex flex-wrap gap-2 justify-center">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    disabled={isLoading}
                    className="btn-secondary text-sm hover-scale disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 md:p-6 border-t border-default">
            <div className="max-w-4xl mx-auto flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Message Swasthyaparivaaran..."
                  className="chat-input w-full"
                  rows="1"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                  disabled={isLoading}
                />
              </div>
              <div className="flex items-center gap-2">
                <input id="file-input" type="file" multiple className="hidden" onChange={(e)=>{
                  const files = Array.from(e.target.files || [])
                  if(files.length===0) return
                  const names = files.map(f=>f.name).join(', ')
                  setInputMessage(prev=> prev ? prev + "\n[Attachments]: " + names : "[Attachments]: " + names)
                }} />
                <button 
                  onClick={()=>document.getElementById('file-input').click()} 
                  className="btn-icon"
                  aria-label="Attach file"
                >
                  <Paperclip className="w-5 h-5 text-muted" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping || isLoading}
                  className="btn-primary h-12 px-5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
