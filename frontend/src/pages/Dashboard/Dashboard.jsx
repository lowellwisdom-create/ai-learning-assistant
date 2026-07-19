import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getDocuments, getFlashcards, getQuizzes } from '../../services/api'
import SyllabusExplorer from '../../components/SyllabusExplorer'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState([
    { label: 'Documents', value: 0, icon: '📄' },
    { label: 'Flashcards', value: 0, icon: '🃏' },
    { label: 'Quizzes', value: 0, icon: '📝' },
  ])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [docs, cards, quizzes] = await Promise.all([
          getDocuments(),
          getFlashcards(),
          getQuizzes(),
        ])
        setStats([
          { label: 'Documents', value: docs.data.count || docs.data.length || 0, icon: '📄' },
          { label: 'Flashcards', value: cards.data.count || cards.data.length || 0, icon: '🃏' },
          { label: 'Quizzes', value: quizzes.data.count || quizzes.data.length || 0, icon: '📝' },
        ])
      } catch {
        // Stats stay at 0 if API is not available
      }
    }
    fetchStats()
  }, [])

  const badges = [
    { title: 'Focused Learner', icon: '🎯', description: 'Started your first study module' },
    { title: 'Quiz Starter', icon: '⭐', description: 'Completed your first quiz' },
    { title: 'Syllabus Explorer', icon: '🧭', description: 'Explored multiple topics' },
  ]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Learning dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {user?.email || 'student'}!</h1>
        <p className="mt-2 text-slate-600">Your AI Learning Assistant Dashboard is ready to guide your next study session.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-2xl">👩‍💻</div>
            <div>
              <h2 className="text-xl font-semibold">Study profile</h2>
              <p className="text-sm text-blue-100">A personalized space for your learning journey.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm text-blue-100">Current focus</p>
              <p className="text-lg font-semibold">Computer Science</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-sm text-blue-100">Goal</p>
              <p className="text-lg font-semibold">Build strong foundations</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Achievements</h2>
          <div className="mt-4 space-y-3">
            {badges.map((badge) => (
              <div key={badge.title} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <div className="text-2xl">{badge.icon}</div>
                <div>
                  <h3 className="font-semibold text-slate-900">{badge.title}</h3>
                  <p className="text-sm text-slate-600">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-2 text-3xl">{stat.icon}</div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link to="/documents" className="block rounded-2xl border border-blue-200 bg-blue-50 p-6 transition hover:shadow-md">
          <div className="mb-2 text-2xl">📄</div>
          <h3 className="font-semibold text-slate-900">Documents</h3>
          <p className="mt-1 text-sm text-slate-600">Upload and manage learning materials</p>
        </Link>

        <Link to="/flashcards" className="block rounded-2xl border border-purple-200 bg-purple-50 p-6 transition hover:shadow-md">
          <div className="mb-2 text-2xl">🃏</div>
          <h3 className="font-semibold text-slate-900">Flashcards</h3>
          <p className="mt-1 text-sm text-slate-600">Create and study flashcards</p>
        </Link>

        <Link to="/quizzes" className="block rounded-2xl border border-green-200 bg-green-50 p-6 transition hover:shadow-md">
          <div className="mb-2 text-2xl">📝</div>
          <h3 className="font-semibold text-slate-900">Quizzes</h3>
          <p className="mt-1 text-sm text-slate-600">Take quizzes to test your knowledge</p>
        </Link>
      </div>

      <SyllabusExplorer />
    </div>
  )
}

export default Dashboard
