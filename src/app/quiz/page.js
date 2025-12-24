'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const questions = [
    {
      id: 'q1',
      question: 'How would you rate your overall mood over the past week?',
      options: ['Very low', 'Low', 'Moderate', 'Good', 'Excellent']
    },
    {
      id: 'q2',
      question: 'How often have you felt stressed or overwhelmed recently?',
      options: ['Almost always', 'Often', 'Sometimes', 'Rarely', 'Never']
    },
    {
      id: 'q3',
      question: 'How would you describe your energy levels throughout the day?',
      options: ['Very low', 'Low', 'Moderate', 'Good', 'High']
    },
    {
      id: 'q4',
      question: 'How well have you been sleeping over the past week?',
      options: ['Very poorly', 'Poorly', 'Fairly', 'Well', 'Very well']
    },
    {
      id: 'q5',
      question: 'How often do you engage in activities that bring you joy?',
      options: ['Almost never', 'Rarely', 'Sometimes', 'Often', 'Almost always']
    }
  ]

  const handleAnswer = (answer) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: answer
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    if (Object.keys(answers).length < questions.length) {
      alert('Please answer all questions before submitting.')
      return
    }

    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(answers),
      })

      if (!response.ok) {
        throw new Error('Failed to generate recommendations')
      }

      const data = await response.json()
      localStorage.setItem('healthReport', JSON.stringify(data))
      router.push('/results')
    } catch (error) {
      console.error('Error submitting quiz:', error)
      alert('There was an error processing your responses. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-pink-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-gray-800">MindCare</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-600 hover:text-pink-600 transition-colors">Home</Link>
            <Link href="/tests" className="text-gray-600 hover:text-pink-600 transition-colors">Tests</Link>
            <Link href="/resources" className="text-gray-600 hover:text-pink-600 transition-colors">Resources</Link>
            <Link href="/about" className="text-gray-600 hover:text-pink-600 transition-colors">About</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            General Wellness Assessment
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Mental Health Check-in
          </p>
          <p className="text-gray-500">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-8 leading-relaxed">
            {currentQ.question}
          </h2>

          <div className="space-y-4">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-200 ${
                  answers[currentQ.id] === option
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md'
                    : 'border-gray-200 hover:border-emerald-200 hover:bg-emerald-25'
                }`}
              >
                <span className="text-lg">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentQuestion === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            ← Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={nextQuestion}
              disabled={!answers[currentQ.id]}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                !answers[currentQ.id]
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700 shadow-lg'
              }`}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!answers[currentQ.id] || isSubmitting}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                !answers[currentQ.id] || isSubmitting
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-blue-600 text-white hover:from-green-600 hover:to-blue-700 shadow-lg'
              }`}
            >
              {isSubmitting ? 'Analyzing...' : 'Get My Results'}
            </button>
          )}
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl p-6 mb-8">
          <div className="flex items-start">
            <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-emerald-800 mb-2">Important Information</h3>
              <p className="text-emerald-700 text-sm leading-relaxed">
                This is a general wellness screening tool and not a substitute for professional medical diagnosis. 
                For more specific assessments, please visit our <Link href="/tests" className="underline hover:text-emerald-800">Tests page</Link>.
              </p>
            </div>
          </div>
        </div>

        {/* Back to Tests */}
        <div className="text-center">
          <Link 
            href="/tests" 
            className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200"
          >
            ← Back to All Tests
          </Link>
        </div>
      </div>
    </div>
  )
}
