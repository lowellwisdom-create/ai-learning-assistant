import { describe, it, expect } from 'vitest'
import { calculateQuizScore, getCompletionPercent, getQuizResults } from './quizUtils.js'

describe('calculateQuizScore', () => {
  it('counts correct selections', () => {
    const questions = [
      { question: 'Q1', answer: 'A' },
      { question: 'Q2', answer: 'B' },
      { question: 'Q3', answer: 'C' }
    ]

    expect(calculateQuizScore(['A', 'X', 'C'], questions)).toBe(2)
  })

  it('returns 0 when no answers match', () => {
    const questions = [
      { question: 'Q1', answer: 'A' },
      { question: 'Q2', answer: 'B' }
    ]

    expect(calculateQuizScore(['X', 'Y'], questions)).toBe(0)
  })
})

describe('getQuizResults', () => {
  it('marks each answer as correct or incorrect', () => {
    const questions = [
      { question: 'Q1', answer: 'A' },
      { question: 'Q2', answer: 'B' }
    ]

    const results = getQuizResults(['A', 'X'], questions)

    expect(results[0].isCorrect).toBe(true)
    expect(results[1].isCorrect).toBe(false)
    expect(results[1].selectedAnswer).toBe('X')
  })
})

describe('getCompletionPercent', () => {
  it('measures answered questions as percentage', () => {
    const questions = [
      { question: 'Q1', answer: 'A' },
      { question: 'Q2', answer: 'B' },
      { question: 'Q3', answer: 'C' }
    ]

    expect(getCompletionPercent(['A', '', ''], questions)).toBe(33)
  })

  it('returns 100 when all questions are answered', () => {
    const questions = [
      { question: 'Q1', answer: 'A' },
      { question: 'Q2', answer: 'B' }
    ]

    expect(getCompletionPercent(['A', 'B'], questions)).toBe(100)
  })
})
