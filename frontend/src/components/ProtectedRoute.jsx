import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  if (loading) {
    return <div className="p-6">Loading...</div>
  }

  if (!user) {
    navigate('/login')
    return null
  }

  return children
}

export default ProtectedRoute
