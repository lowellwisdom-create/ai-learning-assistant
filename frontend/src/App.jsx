import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard/Dashboard'
import DocumentList from './components/documents/DocumentList'
import FlashcardList from './components/flashcards/FlashcardList'
import QuizList from './components/quizzes/QuizList'
import TeacherLogin from './components/teacher/TeacherLogin'
import TeacherDashboard from './components/teacher/TeacherDashboard'
import ProtectedRoute from './components/ProtectedRoute'

const Header = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(() => {
    return window.localStorage.getItem('appTheme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('appTheme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-slate-900 dark:text-white">AI Learning Assistant</Link>
        <div className="flex items-center gap-2 sm:gap-4">
          {user && (
            <>
              <Link to="/dashboard" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Dashboard</Link>
              <Link to="/documents" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Documents</Link>
              <Link to="/flashcards" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Flashcards</Link>
              <Link to="/quizzes" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Quizzes</Link>
            </>
          )}
          {user ? (
            <>
              <button
                onClick={() => setDarkMode((value) => !value)}
                className="rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-300">{user.email}</span>
              <button
                onClick={handleLogout}
                className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setDarkMode((value) => !value)}
                className="rounded px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
              <Link to="/login" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Login</Link>
              <Link to="/teacher-login" className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Teacher</Link>
              <Link to="/signup" className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700">Sign Up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

const AppContent = () => {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl p-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/teacher-login" element={<TeacherLogin/>} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard/>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path="/documents" element={<ProtectedRoute><DocumentList/></ProtectedRoute>} />
          <Route path="/flashcards" element={<ProtectedRoute><FlashcardList/></ProtectedRoute>} />
          <Route path="/quizzes" element={<ProtectedRoute><QuizList/></ProtectedRoute>} />
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white/80 py-8 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-slate-600 dark:text-slate-300 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">AI Learning Assistant</p>
            <p>Study smarter with structured lessons, quizzes, and progress tracking.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
            <Link to="/quizzes" className="hover:text-blue-600">Quizzes</Link>
            <Link to="/signup" className="hover:text-blue-600">Get started</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

import Chatbot from './components/chat/Chatbot'

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
        <Chatbot />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App