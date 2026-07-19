import React, { useState } from 'react'

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Quizzes</h2>
        <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          + Create Quiz
        </button>
      </div>

      {quizzes.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-lg">
          <p className="text-slate-600">No quizzes yet. Create one to test your knowledge.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="p-4 border rounded-lg hover:bg-slate-50 cursor-pointer">
              <h3 className="font-semibold">{quiz.title}</h3>
              <p className="text-sm text-slate-600">{quiz.questions} questions</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default QuizList
