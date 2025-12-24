'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Frown, AlertTriangle } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import ProtectedRoute from '../../components/ProtectedRoute'
import { supabase } from '../../../lib/supabaseClient'

export default function DepressionTestPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const questions = [
    {
      id: 'q1',
      question: 'Little interest or pleasure in doing things',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q2',
      question: 'Feeling down, depressed, or hopeless',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q3',
      question: 'Trouble falling or staying asleep, or sleeping too much',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q4',
      question: 'Feeling tired or having little energy',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q5',
      question: 'Poor appetite or overeating',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q6',
      question: 'Feeling bad about yourself - or that you are a failure or have let yourself or your family down',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q7',
      question: 'Trouble concentrating on things, such as reading the newspaper or watching television',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q8',
      question: 'Moving or speaking so slowly that other people could have noticed. Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q9',
      question: 'Thoughts that you would be better off dead, or of hurting yourself',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
      id: 'q10',
      question: 'If you checked off any problems, how difficult have these problems made it for you at work, home, or with other people?',
      options: ['Not difficult at all', 'Somewhat difficult', 'Very difficult', 'Extremely difficult']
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
      // Get auth session for saving results
      const { data: { session } } = await supabase.auth.getSession()
      
      // Convert answers to the new format
      const responses = questions.map(q => ({
        question: q.question,
        answer: answers[q.id]
      }))

      const headers = {
        'Content-Type': 'application/json',
      }
      
      // Add auth token if available
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`
      }

      const response = await fetch('/api/depression-test', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ responses }),
      })

      const data = await response.json()
      
      if (data.success) {
        localStorage.setItem('healthReport', JSON.stringify(data.report))
        router.push('/results-new')
      } else {
        alert('Failed to process test. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting test:', error)
      alert('There was an error processing your responses. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 glass-card rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-user">
            <div className="animate-spin rounded-full h-10 w-10 border-3 border-[var(--accent)] border-t-transparent"></div>
          </div>
          <p className="text-default text-lg font-medium">Analyzing your responses...</p>
          <p className="text-muted text-sm mt-2">This will only take a moment</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-4xl mx-auto px-6 py-12 pt-28">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInUp">
          <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user">
            <Frown className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-default mb-4">
            Depression Assessment
          </h1>
          <p className="text-xl text-muted">
            PHQ-9 Depression Screening
          </p>
        </div>

        {/* Progress Bar & Question Card */}
        <div className="glass-card p-8 mb-8 shadow-medium animate-slideInUp stagger-1">
          <div className="mb-6">
            <div className="flex justify-between text-sm text-muted mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="h-3 rounded-full transition-all duration-500 ease-out shadow-lg"
                style={{ 
                  width: `${progress}%`,
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                  boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
                }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-default mb-6 leading-relaxed">
              {currentQ.question}
            </h2>
          </div>

          {/* Answer Options */}
          <div className="grid gap-4">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`glass-card border-2 transition-all duration-200 hover-lift rounded-xl p-6 text-left ${
                  answers[currentQ.id] === option
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                    : 'border-default hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-default">{option}</span>
                  <div className={`w-6 h-6 border-2 rounded-full ${
                    answers[currentQ.id] === option ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--accent)]'
                  }`}></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center animate-slideInUp stagger-2">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className={`btn-secondary px-6 py-3 ${
              currentQuestion === 0
                ? 'opacity-50 cursor-not-allowed'
                : 'hover-scale'
            }`}
          >
            ← Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={nextQuestion}
              disabled={!answers[currentQ.id]}
              className={`btn-primary px-8 py-3 ${
                !answers[currentQ.id]
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover-scale'
              }`}
            >
              <span style={{color: 'white'}}>Next →</span>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!answers[currentQ.id]}
              className={`btn-primary px-8 py-3 ${
                !answers[currentQ.id]
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover-scale'
              }`}
            >
              <span style={{color: 'white'}}>Submit</span>
            </button>
          )}
        </div>
      </div>

      <SiteFooter />
    </div>
    </ProtectedRoute>
  )
}

