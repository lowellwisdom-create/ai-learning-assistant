import React, { useEffect, useRef, useState } from 'react'
import { sendChatMessage } from '../../services/api'

const SUBJECTS = {
  general: {
    id: 'general',
    label: 'Study Assistant',
    subtitle: 'Ask me anything about your syllabus',
    welcome: "Hi! I'm your AI study assistant. Ask me about anything on your syllabus, or paste in something you're stuck on.",
  },
  'computer-science': {
    id: 'computer-science',
    label: 'Computer Science Tutor',
    subtitle: 'Grade 12 Study Guide — all 13 chapters',
    welcome: "Hi! I'm your Computer Science tutor, covering all 13 chapters of the Grade 12 Study Guide — hardware, networking, databases, programming, algorithms, logic gates, data representation, and more. What would you like help with?",
  },
}

const getWelcomeMessage = (subjectId) => ({
  role: 'assistant',
  content: SUBJECTS[subjectId].welcome,
})

const ChatBubble = ({ role, content }) => {
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
        }`}
      >
        {content}
      </div>
    </div>
  )
}

const Chatbot = () => {
  const [open, setOpen] = useState(false)
  const [subjectId, setSubjectId] = useState('general')
  const [messages, setMessages] = useState([getWelcomeMessage('general')])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const scrollRef = useRef(null)

  const handleSubjectChange = (nextSubjectId) => {
    if (nextSubjectId === subjectId) return
    setSubjectId(nextSubjectId)
    setMessages([getWelcomeMessage(nextSubjectId)])
    setInput('')
    setError('')
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open, loading])

  const handleSend = async (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setError('')
    setLoading(true)

    try {
      // Only send role/content pairs the backend expects, and skip the initial welcome message
      const payload = nextMessages
        .slice(1)
        .map((m) => ({ role: m.role, content: m.content }))

      const res = await sendChatMessage(payload, subjectId)
      setMessages((prev) => [...prev, { role: 'assistant', content: res.data.reply }])
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[28rem] w-80 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:w-96">
          <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3 dark:border-slate-700">
            <div>
              <p className="text-sm font-semibold text-white">{SUBJECTS[subjectId].label}</p>
              <p className="text-xs text-blue-100">{SUBJECTS[subjectId].subtitle}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/60">
            {Object.values(SUBJECTS).map((subject) => (
              <button
                key={subject.id}
                onClick={() => handleSubjectChange(subject.id)}
                className={`flex-1 rounded-full px-2 py-1.5 text-xs font-semibold transition ${
                  subject.id === subjectId
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {subject.label}
              </button>
            ))}
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <ChatBubble key={i} role={m.role} content={m.content} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Thinking…
                </div>
              </div>
            )}
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-700">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              className="flex-1 rounded-full border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-600"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-lg hover:bg-blue-700"
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}

export default Chatbot
