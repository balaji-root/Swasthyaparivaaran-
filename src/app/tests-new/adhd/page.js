'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Zap } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import ProtectedRoute from '../../components/ProtectedRoute'
import { supabase } from '../../../lib/supabaseClient'

export default function ADHDTestPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(false)

  const questions = [
    {
      id: 1,
      question: "How often do you have trouble wrapping up the final details of a project once the challenging parts have been done?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 2,
      question: "How often do you have difficulty getting things in order when you have to do a task that requires organization?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 3,
      question: "How often do you have problems remembering appointments or obligations?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 4,
      question: "When you have a task that requires a lot of thought, how often do you avoid or delay getting started?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 5,
      question: "How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 6,
      question: "How often do you feel overly active and compelled to do things, like you were driven by a motor?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 7,
      question: "How often do you make careless mistakes when you have to work on a boring or difficult project?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 8,
      question: "How often do you have difficulty keeping your attention when you are doing boring or repetitive work?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 9,
      question: "How often do you have difficulty concentrating on what people say to you, even when they are speaking to you directly?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 10,
      question: "How often do you misplace or have difficulty finding things at home or at work?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 11,
      question: "How often are you distracted by activity or noise around you?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 12,
      question: "How often do you leave your seat in meetings or other situations in which you are expected to remain seated?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 13,
      question: "How often do you feel restless or fidgety?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 14,
      question: "How often do you have difficulty unwinding and relaxing when you have time to yourself?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 15,
      question: "How often do you find yourself talking too much when you are in social situations?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 16,
      question: "When you're in a conversation, how often do you find yourself finishing the sentences of the people you are talking to before they can finish them themselves?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 17,
      question: "How often do you have difficulty waiting your turn in situations when turn taking is required?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    },
    {
      id: 18,
      question: "How often do you interrupt others when they are busy?",
      options: ["Never", "Rarely", "Sometimes", "Often", "Very Often"]
    }
  ]

  const handleAnswer = (answer) => {
    const newResponses = [...responses]
    newResponses[currentQuestion] = {
      question: questions[currentQuestion].question,
      answer: answer
    }
    setResponses(newResponses)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      submitTest(newResponses)
    }
  }

  const submitTest = async (finalResponses) => {
    setLoading(true)
    try {
      // Get auth session for saving results
      const { data: { session } } = await supabase.auth.getSession()
      
      const headers = {
        'Content-Type': 'application/json',
      }
      
      // Add auth token if available
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`
      }

      const response = await fetch('/api/adhd-test', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ responses: finalResponses }),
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
      alert('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (loading) {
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
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-default mb-4">
            ADHD Assessment
          </h1>
          <p className="text-xl text-muted">
            Adult ADHD Self-Report Scale (ASRS)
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
              {questions[currentQuestion].question}
            </h2>
          </div>

          {/* Answer Options */}
          <div className="grid gap-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="glass-card border-2 border-default hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] rounded-xl p-6 text-left transition-all duration-200 hover-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-default">{option}</span>
                  <div className="w-6 h-6 border-2 border-[var(--accent)] rounded-full"></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center animate-slideInUp stagger-2">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className={`btn-secondary px-6 py-3 ${
              currentQuestion === 0
                ? 'opacity-50 cursor-not-allowed'
                : 'hover-scale'
            }`}
          >
            ← Previous
          </button>
          
          <Link
            href="/tests-new"
            className="text-[var(--accent)] hover:text-[var(--accent-hover)] font-medium transition-colors duration-200"
          >
            Back to Tests
          </Link>
        </div>
      </div>

      <SiteFooter />
      
    </div>
    </ProtectedRoute>
  )
}









