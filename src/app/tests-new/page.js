import Link from 'next/link'
import { Frown, AlertTriangle, Zap, Heart, RefreshCw, Repeat, Users, Moon, Clock, FileText, MessageCircle, Activity, Sparkles } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function TestsPage() {
  const tests = [
    {
      id: 'depression',
      title: 'Depression Assessment',
      subtitle: 'PHQ-9 Screening',
      description: 'A clinically-validated 9-question assessment for depression symptoms based on the Patient Health Questionnaire.',
      duration: '5-10 minutes',
      questions: 10,
      color: 'pink',
      icon: <Frown />
    },
    {
      id: 'anxiety',
      title: 'Anxiety Assessment',
      subtitle: 'GAD-7 Screening',
      description: 'A comprehensive assessment for generalized anxiety disorder symptoms and anxiety levels.',
      duration: '5-8 minutes',
      questions: 11,
      color: 'blue',
      icon: <AlertTriangle />
    },
    {
      id: 'adhd',
      title: 'ADHD Assessment',
      subtitle: 'Adult ADHD Self-Report Scale',
      description: 'An 18-question assessment for attention-deficit/hyperactivity disorder symptoms in adults.',
      duration: '8-12 minutes',
      questions: 18,
      color: 'blue',
      icon: <Zap />
    },
    {
      id: 'ocd',
      title: 'OCD Assessment',
      subtitle: 'Obsessive-Compulsive Disorder',
      description: 'A comprehensive assessment for obsessive-compulsive disorder symptoms and behaviors.',
      duration: '10-15 minutes',
      questions: 23,
      color: 'teal',
      icon: <RefreshCw />
    },
    {
      id: 'bipolar',
      title: 'Bipolar Assessment',
      subtitle: 'Mood Disorder Screening',
      description: 'A screening tool for bipolar disorder symptoms and mood episodes.',
      duration: '8-12 minutes',
      questions: 16,
      color: 'indigo',
      icon: <Zap />
    },
    {
      id: 'ptsd',
      title: 'PTSD Assessment',
      subtitle: 'Post-Traumatic Stress Disorder',
      description: 'A screening tool for post-traumatic stress disorder symptoms and trauma-related experiences.',
      duration: '5-8 minutes',
      questions: 8,
      color: 'red',
      icon: <AlertTriangle />
    },
    {
      id: 'youth',
      title: 'Youth Mental Health',
      subtitle: 'Pediatric Symptom Checklist',
      description: 'A comprehensive assessment designed specifically for children and adolescents.',
      duration: '10-15 minutes',
      questions: 35,
      color: 'green',
      icon: <Users />
    }
  ]

  const getColorClasses = (color) => {
    const colorMap = {
      pink: 'bg-pink-100 text-pink-600 border-pink-200 hover:bg-pink-200',
      purple: 'bg-purple-100 text-purple-600 border-purple-200 hover:bg-purple-200',
      blue: 'bg-blue-100 text-blue-600 border-blue-200 hover:bg-blue-200',
      indigo: 'bg-indigo-100 text-indigo-600 border-indigo-200 hover:bg-indigo-200',
      yellow: 'bg-yellow-100 text-yellow-600 border-yellow-200 hover:bg-yellow-200',
      red: 'bg-red-100 text-red-600 border-red-200 hover:bg-red-200',
      green: 'bg-green-100 text-green-600 border-green-200 hover:bg-green-200',
      emerald: 'bg-emerald-100 text-emerald-600 border-emerald-200 hover:bg-emerald-200',
      teal: 'bg-teal-100 text-teal-600 border-teal-200 hover:bg-teal-200'
    }
    return colorMap[color] || colorMap.pink
  }

  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-7xl mx-auto px-6 py-12 pt-28">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-default mb-4">
            Mental Health Assessments
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
            Choose the assessment that best fits your needs. Each test is designed with compassion 
            and provides personalized insights to support your mental health journey.
          </p>
        </div>

        {/* Tests Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tests.map((test) => (
            <Link key={test.id} href={`/tests-new/${test.id}`} className="group">
              <div className="glass-card p-6 hover-scale shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mb-4 shadow-user">
                  <div className="text-white">{test.icon}</div>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-default mb-1">{test.title}</h3>
                  <p className="text-sm text-muted mb-3">{test.subtitle}</p>
                  <p className="text-muted text-sm leading-relaxed">{test.description}</p>
                </div>

                <div className="flex items-center justify-between text-sm text-muted">
                  <span className="flex items-center space-x-1"><Clock className="w-4 h-4" /><span>{test.duration}</span></span>
                  <span className="flex items-center space-x-1"><FileText className="w-4 h-4" /><span>{test.questions} questions</span></span>
                </div>

                <div className="mt-4 pt-4 border-t border-default">
                  <span className="btn-secondary text-sm hover-scale">
                    Start Assessment →
                  </span>
                </div>
              </div>
            </Link>
          ))}
          
          {/* Wellness Analyzer Card - Featured */}
          <Link href="/wellness-analyzer" className="group">
            <div className="glass-card p-6 hover-scale shadow-medium hover:shadow-large transition-all duration-300 border-2 border-[var(--primary-teal)]">
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="w-4 h-4 text-[var(--primary-purple)]" />
                <span className="text-xs font-semibold text-[var(--primary-purple)] uppercase tracking-wide">New</span>
              </div>
              <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mb-4 shadow-user animate-float">
                <Activity className="w-8 h-8 text-white" />
              </div>
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-default mb-1">Wellness Analyzer</h3>
                <p className="text-sm text-muted mb-3">Complete Health Assessment</p>
                <p className="text-muted text-sm leading-relaxed">Get comprehensive personalized recommendations for diet, exercise, sleep, and mental wellness based on your lifestyle.</p>
              </div>

              <div className="flex items-center justify-between text-sm text-muted">
                <span className="flex items-center space-x-1"><Activity className="w-4 h-4" /><span>AI-Powered</span></span>
                <span className="flex items-center space-x-1"><Clock className="w-4 h-4" /><span>10-15 min</span></span>
              </div>

              <div className="mt-4 pt-4 border-t border-default">
                <span className="btn-primary text-sm hover-scale inline-block">
                  <span style={{color: 'white'}}>Start Analysis →</span>
                </span>
              </div>
            </div>
          </Link>

          {/* AI Companion Card */}
          <Link href="/companion" className="group">
            <div className="glass-card p-6 hover-scale shadow-medium hover:shadow-large transition-all duration-300">
              <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mb-4 shadow-user">
                <Moon className="w-8 h-8 text-white" />
              </div>
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-default mb-1">AI Companion</h3>
                <p className="text-sm text-muted mb-3">Chat with Swasthyaparivaaran</p>
                <p className="text-muted text-sm leading-relaxed">Your compassionate AI mental health companion. Chat about anything on your mind and get emotional support.</p>
              </div>

              <div className="flex items-center justify-between text-sm text-muted">
                <span className="flex items-center space-x-1"><MessageCircle className="w-4 h-4" /><span>Always available</span></span>
                <span className="flex items-center space-x-1"><Clock className="w-4 h-4" /><span>24/7</span></span>
              </div>

              <div className="mt-4 pt-4 border-t border-default">
                <span className="btn-secondary text-sm hover-scale">
                  Chat Now →
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Important Notice */}
        <div className="glass-card p-8 text-center shadow-medium">
          <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-default mb-3">Important Information</h3>
          <p className="text-muted leading-relaxed max-w-2xl mx-auto">
            These assessments are screening tools and not a substitute for professional medical diagnosis. 
            If you&apos;re experiencing severe symptoms or thoughts of self-harm, please contact a mental health 
            professional or crisis helpline immediately.
          </p>
          <div className="mt-4 text-sm text-muted">
            <p>National Suicide Prevention Lifeline: 988</p>
            <p>Crisis Text Line: Text HOME to 741741</p>
          </div>
        </div>

      </div>

      <SiteFooter />
    </div>
  )
}
