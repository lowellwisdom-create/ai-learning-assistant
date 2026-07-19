import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DEMO_TEACHER = {
  email: 'teacher@school.com',
  password: 'teacher123',
  name: 'Ms. Rivera'
}

const TeacherLogin = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (email === DEMO_TEACHER.email && password === DEMO_TEACHER.password) {
      localStorage.setItem('teacherAuth', JSON.stringify({ name: DEMO_TEACHER.name, email: DEMO_TEACHER.email }))
      navigate('/teacher-dashboard')
      return
    }

    setError('Invalid teacher credentials. Try teacher@school.com / teacher123')
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Teacher portal</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Sign in to track learner progress</h1>
        <p className="mt-2 text-slate-600">Use the demo teacher account to review learner activity and module completion.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="teacher@school.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="teacher123"
          />
        </div>

        {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button type="submit" className="rounded-full bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700">
          Sign in
        </button>
      </form>
    </div>
  )
}

export default TeacherLogin
