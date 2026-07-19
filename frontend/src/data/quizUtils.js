export const calculateQuizScore = (answers, questions) => {
  return questions.reduce((score, question, index) => {
    return score + (answers[index] === question.answer ? 1 : 0)
  }, 0)
}

export const getQuizResults = (answers, questions) => {
  return questions.map((question, index) => ({
    ...question,
    selectedAnswer: answers[index],
    isCorrect: answers[index] === question.answer
  }))
}

export const getCompletionPercent = (answers, questions) => {
  if (!questions.length) return 0
  const answeredCount = answers.filter((answer) => Boolean(answer)).length
  return Math.round((answeredCount / questions.length) * 100)
}
