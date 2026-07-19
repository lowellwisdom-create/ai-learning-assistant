import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const defaultLearnerProgress = [
  { name: 'Amina', module: 'Programming Fundamentals', score: '8/10', status: 'In progress' },
  { name: 'Daniel', module: 'Databases', score: '10/10', status: 'Completed' },
  { name: 'Sara', module: 'Computer Networks', score: '6/10', status: 'Needs review' }
]

const TeacherDashboard = () => {
  const navigate = useNavigate()
  const [teacher, setTeacher] = useState(null)
  const [learnerProgress, setLearnerProgress] = useState(defaultLearnerProgress)

  useEffect(() => {
    const savedTeacher = localStorage.getItem('teacherAuth')
    if (!savedTeacher) {
      navigate('/teacher-login')
      return
    }

    const storedProgress = localStorage.getItem('learnerProgress')
    if (storedProgress) {
      setLearnerProgress(JSON.parse(storedProgress))
    }

    setTeacher(JSON.parse(savedTeacher))
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('teacherAuth')
    navigate('/teacher-login')
  }

  if (!teacher) return null

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Teacher dashboard</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {teacher.name}</h1>
            <p className="mt-2 text-slate-600">Track learner progress and guide next steps.</p>
          </div>
          <button onClick={handleLogout} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
            Logout
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Learners monitored</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{learnerProgress.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed modules</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{learnerProgress.filter((learner) => learner.status === 'Completed').length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Needs attention</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{learnerProgress.filter((learner) => learner.status === 'Needs review').length}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Learner progress overview</h2>
        <div className="mt-4 space-y-3">
          {learnerProgress.map((learner) => (
            <div key={learner.name} className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{learner.name}</p>
                <p className="text-sm text-slate-600">{learner.module}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">{learner.score}</span>
                <span className="text-sm text-slate-600">{learner.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboard
