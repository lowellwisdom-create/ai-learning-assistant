import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const getHello = () => api.get('/hello')
export const signup = (email, password) => api.post('/auth/signup', { email, password })
export const login = (email, password) => api.post('/auth/login', { email, password })
export const getMe = () => api.get('/auth/me')

export const getDocuments = () => api.get('/documents')
export const createDocument = (data) => api.post('/documents', data)
export const deleteDocument = (id) => api.delete(`/documents/${id}`)

export const getFlashcards = () => api.get('/flashcards')
export const createFlashcard = (data) => api.post('/flashcards', data)
export const deleteFlashcard = (id) => api.delete(`/flashcards/${id}`)

export const getQuizzes = () => api.get('/quizzes')
export const createQuiz = (data) => api.post('/quizzes', data)
export const deleteQuiz = (id) => api.delete(`/quizzes/${id}`)

export const sendChatMessage = (messages, subject) => api.post('/chat', { messages, subject })

export default api
