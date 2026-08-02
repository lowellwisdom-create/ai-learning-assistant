import React, { useEffect, useState } from 'react'
import { syllabusContent } from '../data/syllabusContent'
import { grade12CSModules, grade12CSContent } from '../data/grade12CSContent'
import { calculateQuizScore, getCompletionPercent, getQuizResults } from '../data/quizUtils'

const syllabusModules = [
  {
    id: 'programming',
    title: 'Programming Fundamentals',
    icon: '💻',
    duration: '2 weeks',
    level: 'Beginner',
    summary: 'Build confidence with variables, loops, functions, and problem solving.',
    topics: ['Variables and data types', 'Conditionals and loops', 'Functions and debugging']
  },
  {
    id: 'ds',
    title: 'Data Structures & Algorithms',
    icon: '🧠',
    duration: '3 weeks',
    level: 'Intermediate',
    summary: 'Learn how to structure data efficiently and solve problems faster.',
    topics: ['Arrays and linked lists', 'Stacks and queues', 'Trees and graphs']
  },
  {
    id: 'db',
    title: 'Databases',
    icon: '🗄️',
    duration: '2 weeks',
    level: 'Intermediate',
    summary: 'Understand how data is stored, queried, and managed in real applications.',
    topics: ['SQL queries', 'Schema design', 'Normalization and indexing']
  },
  {
    id: 'networks',
    title: 'Computer Networks',
    icon: '🌐',
    duration: '2 weeks',
    level: 'Intermediate',
    summary: 'Explore how devices connect, communicate, and exchange data securely.',
    topics: ['TCP/IP', 'HTTP and DNS', 'Routing and security']
  },
  {
    id: 'os',
    title: 'Operating Systems',
    icon: '🖥️',
    duration: '2 weeks',
    level: 'Intermediate',
    summary: 'See how operating systems manage processes, memory, and files.',
    topics: ['Processes and threads', 'Scheduling', 'Memory management']
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    icon: '🤖',
    duration: '3 weeks',
    level: 'Advanced',
    summary: 'Discover the foundations of AI, machine learning, and intelligent systems.',
    topics: ['Search algorithms', 'Neural networks', 'Ethics in AI']
  }
]

const subjects = [
  {
    id: 'general',
    label: 'General CS Topics',
    description: 'Foundational computer science topics for self-paced exploration.',
    modules: syllabusModules,
    content: syllabusContent
  },
  {
    id: 'grade12',
    label: 'Grade 12 Computer Science Study Guide',
    description: 'All 13 chapters of the Northcote Academy Grade 12 Computer Science Study Guide (NSSCAS syllabus).',
    modules: grade12CSModules,
    content: grade12CSContent
  }
]

const SyllabusExplorer = () => {
  const [activeSubjectId, setActiveSubjectId] = useState(subjects[0].id)
  const activeSubject = subjects.find((subject) => subject.id === activeSubjectId) || subjects[0]
  const syllabusModules = activeSubject.modules
  const syllabusContentForSubject = activeSubject.content

  const [activeModuleId, setActiveModuleId] = useState(syllabusModules[0].id)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submittedAnswers, setSubmittedAnswers] = useState({})
  const [showExplanations, setShowExplanations] = useState({})

  useEffect(() => {
    const savedResults = window.localStorage.getItem('syllabusQuizResults')
    if (savedResults) {
      setSubmittedAnswers(JSON.parse(savedResults))
    }
  }, [])

  const handleSubjectChange = (subjectId) => {
    const nextSubject = subjects.find((subject) => subject.id === subjectId)
    setActiveSubjectId(subjectId)
    setActiveModuleId(nextSubject.modules[0].id)
    setSelectedAnswers({})
    setShowExplanations({})
  }

  const activeModule = syllabusModules.find((module) => module.id === activeModuleId) || syllabusModules[0]
  const content = syllabusContentForSubject.find((item) => item.id === activeModule.id) || syllabusContentForSubject[0]

  const handleAnswerChange = (questionIndex, value) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [content.id]: {
        ...(prev[content.id] || {}),
        [questionIndex]: value
      }
    }))
  }

  const handleSubmit = () => {
    const answers = content.quizzes.map((_, index) => selectedAnswers[content.id]?.[index] || '')
    const results = getQuizResults(answers, content.quizzes)
    const score = calculateQuizScore(answers, content.quizzes)
    const nextValue = {
      answers,
      score,
      totalQuestions: content.quizzes.length,
      results
    }

    setSubmittedAnswers((prev) => {
      const updated = {
        ...prev,
        [content.id]: nextValue
      }
      window.localStorage.setItem('syllabusQuizResults', JSON.stringify(updated))

      const progressSummary = [
        {
          name: 'Amina',
          module: activeModule.title,
          score: `${score}/${content.quizzes.length}`,
          status: score >= Math.ceil(content.quizzes.length / 2) ? 'Completed' : 'In progress'
        },
        {
          name: 'Daniel',
          module: activeModule.title,
          score: `${score}/${content.quizzes.length}`,
          status: score >= Math.ceil(content.quizzes.length / 2) ? 'Completed' : 'In progress'
        },
        {
          name: 'Sara',
          module: activeModule.title,
          score: `${score}/${content.quizzes.length}`,
          status: score >= Math.ceil(content.quizzes.length / 2) ? 'Completed' : 'Needs review'
        }
      ]

      window.localStorage.setItem('learnerProgress', JSON.stringify(progressSummary))
      return updated
    })
  }

  const savedModule = submittedAnswers[content.id]
  const submitted = savedModule?.answers || []
  const results = savedModule?.results || getQuizResults(submitted, content.quizzes)
  const score = savedModule?.score ?? calculateQuizScore(submitted, content.quizzes)
  const currentModuleAnswers = content.quizzes.map((_, index) => selectedAnswers[content.id]?.[index] || '')
  const completionPercent = getCompletionPercent(currentModuleAnswers, content.quizzes)
  const completedModules = syllabusModules.filter((module) => submittedAnswers[module.id]).length
  const overallProgress = Math.round((completedModules / syllabusModules.length) * 100)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Computer Science Syllabus</p>
          <h3 className="text-2xl font-bold text-slate-900">Explore the core roadmap</h3>
          <p className="mt-2 text-sm text-slate-600">{activeSubject.description}</p>
        </div>
        <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {completedModules}/{syllabusModules.length} modules practiced
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => handleSubjectChange(subject.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              subject.id === activeSubjectId
                ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
            }`}
          >
            {subject.label}
          </button>
        ))}
      </div>

      <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex items-center justify-between text-sm font-semibold text-blue-700">
          <span>Overall progress</span>
          <span>{overallProgress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white">
          <div className="h-2 rounded-full bg-blue-600" style={{ width: `${overallProgress}%` }} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="flex flex-col gap-2">
          {syllabusModules.map((module) => {
            const isActive = module.id === activeModule.id
            return (
              <button
                key={module.id}
                onClick={() => setActiveModuleId(module.id)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{module.title}</span>
                  <span>{module.icon}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">{module.level} • {module.duration}</div>
                {submittedAnswers[module.id] && (
                  <div className="mt-2 h-1.5 rounded-full bg-slate-200">
                    <div
                      className="h-1.5 rounded-full bg-blue-600"
                      style={{ width: `${Math.round((submittedAnswers[module.id].score / submittedAnswers[module.id].totalQuestions) * 100)}%` }}
                    />
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700">{activeModule.level}</span>
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700">{activeModule.duration}</span>
          </div>
          <h4 className="mt-4 text-xl font-semibold text-slate-900">{activeModule.title}</h4>
          <p className="mt-2 text-sm text-slate-600">{activeModule.summary}</p>

          <div className="mt-5">
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Topics covered</h5>
            <ul className="mt-3 space-y-2">
              {activeModule.topics.map((topic) => (
                <li key={topic} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Topic notes</h5>
            <ul className="mt-3 space-y-2">
              {content.notes.map((note) => (
                <li key={note} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <span>Current module progress</span>
              <span>{completionPercent}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-green-500" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Study materials</h5>
              <ul className="mt-3 space-y-2">
                {content.materials.map((material) => (
                  <li key={material.title} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <div className="font-medium">{material.type}: {material.title}</div>
                    {material.link ? (
                      <a href={material.link} target="_blank" rel="noreferrer" className="mt-1 inline-block text-blue-600 hover:underline">
                        Open resource
                      </a>
                    ) : (
                      <span className="mt-1 inline-block text-xs font-medium text-slate-500">Included in this platform</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Practice quiz</h5>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedAnswers((prev) => ({ ...prev, [content.id]: {} }))
                      setShowExplanations({})
                    }}
                    className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Restart
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="rounded-full bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Check answers
                  </button>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                {content.quizzes.map((quiz, index) => (
                  <div key={quiz.question} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-800">{index + 1}. {quiz.question}</p>
                    <div className="mt-2 space-y-1 text-sm text-slate-600">
                      {quiz.options.map((option) => (
                        <label key={option} className="flex items-center gap-2 rounded border border-slate-200 bg-white px-2 py-1">
                          <input
                            type="radio"
                            name={`${content.id}-${index}`}
                            value={option}
                            checked={selectedAnswers[content.id]?.[index] === option}
                            onChange={() => handleAnswerChange(index, option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowExplanations((prev) => ({ ...prev, [`${content.id}-${index}`]: !prev[`${content.id}-${index}`] }))}
                        className="text-sm font-semibold text-blue-600 hover:underline"
                      >
                        {showExplanations[`${content.id}-${index}`] ? 'Hide explanation' : 'Show explanation'}
                      </button>
                      {submitted.length > 0 && (
                        <span className={`text-sm font-medium ${results[index].isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                          {results[index].isCorrect ? 'Correct' : `Correct answer: ${quiz.answer}`}
                        </span>
                      )}
                    </div>
                    {showExplanations[`${content.id}-${index}`] && (
                      <p className="mt-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-blue-700">
                        {quiz.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              {submitted.length > 0 && (
                <div className="mt-4 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                  Score: {score}/{content.quizzes.length}
                </div>
              )}
              {submitted.length > 0 && (
                <p className="mt-2 text-xs text-slate-500">
                  Saved for this topic and restored the next time you visit it.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SyllabusExplorer
