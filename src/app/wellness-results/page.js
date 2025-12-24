'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  Heart, Sun, Moon, Utensils, Dumbbell, Brain, Target, 
  TrendingUp, AlertCircle, Sparkles, Coffee, Clock, Home,
  CheckCircle, ArrowRight, Download
} from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function WellnessResultsPage() {
  const router = useRouter()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedReport = localStorage.getItem('wellnessReport')
    if (savedReport) {
      setReport(JSON.parse(savedReport))
      setLoading(false)
    } else {
      router.push('/wellness-analyzer')
    }
  }, [router])

  const handleDownload = async () => {
    if (!report) return
    
    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF()
      
      let y = 20
      const pageWidth = doc.internal.pageSize.getWidth()
      const margin = 20
      const maxWidth = pageWidth - 2 * margin
      
      // Helper function to add text with wrapping
      const addText = (text, fontSize = 10, isBold = false, color = [0, 0, 0]) => {
        doc.setFontSize(fontSize)
        doc.setFont('helvetica', isBold ? 'bold' : 'normal')
        doc.setTextColor(...color)
        const lines = doc.splitTextToSize(text, maxWidth)
        lines.forEach(line => {
          if (y > 270) {
            doc.addPage()
            y = 20
          }
          doc.text(line, margin, y)
          y += fontSize * 0.5
        })
        y += 3
      }
      
      // Header
      doc.setFillColor(138, 99, 210) // Purple gradient color
      doc.rect(0, 0, pageWidth, 30, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(22)
      doc.setFont('helvetica', 'bold')
      doc.text('SWASTHYAPARIVAARAN', margin, 15)
      doc.setFontSize(12)
      doc.setFont('helvetica', 'normal')
      doc.text('Wellness Report', margin, 23)
      
      y = 40
      doc.setTextColor(0, 0, 0)
      addText(`Generated: ${new Date().toLocaleDateString()}`, 10, false, [100, 100, 100])
      y += 5
      
      // Health Score
      addText('YOUR HEALTH SCORE', 16, true, [138, 99, 210])
      addText(`${report.healthScore}/100`, 20, true, [138, 99, 210])
      y += 5
      
      // Overall Assessment
      addText('OVERALL ASSESSMENT', 14, true, [138, 99, 210])
      addText(report.overallAssessment, 10)
      y += 5
      
      // Key Insights
      addText('KEY INSIGHTS', 14, true, [138, 99, 210])
      report.keyInsights.forEach((insight, i) => {
        addText(`${i + 1}. ${insight}`, 10)
      })
      y += 5
      
      // Daily Routine
      addText('DAILY ROUTINE', 14, true, [138, 99, 210])
      addText('Morning:', 10, true)
      addText(report.dailyRoutine.morning, 10)
      addText('Afternoon:', 10, true)
      addText(report.dailyRoutine.afternoon, 10)
      addText('Evening:', 10, true)
      addText(report.dailyRoutine.evening, 10)
      y += 5
      
      // Nutrition Plan
      addText('NUTRITION PLAN', 14, true, [138, 99, 210])
      addText('Breakfast:', 10, true)
      report.nutritionPlan.breakfast.forEach(item => addText(`• ${item}`, 9))
      addText('Lunch:', 10, true)
      report.nutritionPlan.lunch.forEach(item => addText(`• ${item}`, 9))
      addText('Dinner:', 10, true)
      report.nutritionPlan.dinner.forEach(item => addText(`• ${item}`, 9))
      addText('Snacks:', 10, true)
      report.nutritionPlan.snacks.forEach(item => addText(`• ${item}`, 9))
      addText('Hydration:', 10, true)
      addText(report.nutritionPlan.hydration, 9)
      y += 5
      
      // Exercise Plan
      addText('EXERCISE PLAN', 14, true, [138, 99, 210])
      addText('Cardio:', 10, true)
      addText(`${report.exercisePlan.cardio.activity}`, 9)
      addText(`${report.exercisePlan.cardio.frequency}, ${report.exercisePlan.cardio.duration}`, 9)
      addText(report.exercisePlan.cardio.benefits, 9)
      y += 2
      addText('Strength:', 10, true)
      addText(`${report.exercisePlan.strength.activity}`, 9)
      addText(`${report.exercisePlan.strength.frequency}, ${report.exercisePlan.strength.duration}`, 9)
      addText(report.exercisePlan.strength.benefits, 9)
      y += 2
      addText('Flexibility:', 10, true)
      addText(`${report.exercisePlan.flexibility.activity}`, 9)
      addText(`${report.exercisePlan.flexibility.frequency}, ${report.exercisePlan.flexibility.duration}`, 9)
      addText(report.exercisePlan.flexibility.benefits, 9)
      y += 5
      
      // Sleep Optimization
      addText('SLEEP OPTIMIZATION', 14, true, [138, 99, 210])
      addText('Schedule:', 10, true)
      addText(report.sleepOptimization.sleepSchedule, 9)
      addText('Bedtime Routine:', 10, true)
      report.sleepOptimization.bedtimeRoutine.forEach(step => addText(`• ${step}`, 9))
      y += 5
      
      // Short-term Goals
      addText('SHORT-TERM GOALS (2-4 weeks)', 14, true, [138, 99, 210])
      report.shortTermGoals.forEach((goal, i) => {
        addText(`${i + 1}. ${goal}`, 10)
      })
      y += 5
      
      // Long-term Goals
      addText('LONG-TERM GOALS (3-6 months)', 14, true, [138, 99, 210])
      report.longTermGoals.forEach((goal, i) => {
        addText(`${i + 1}. ${goal}`, 10)
      })
      y += 5
      
      // Encouragement
      addText('MOTIVATION', 14, true, [138, 99, 210])
      addText(report.encouragement, 10)
      y += 10
      
      // Footer
      doc.setFontSize(8)
      doc.setTextColor(100, 100, 100)
      doc.text('This report is for informational purposes only and does not replace professional medical advice.', margin, y)
      
      // Save PDF
      doc.save(`wellness-report-${new Date().toISOString().split('T')[0]}.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  if (loading || !report) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[var(--primary-teal)] border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted">Loading your wellness report...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-app-gradient flex flex-col">
      <SiteHeader />

      <div className="flex-1 max-w-6xl mx-auto px-6 py-12 pt-24 md:pt-32 w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInUp">
          <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user animate-float">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-default mb-4">
            Your Wellness Report
          </h1>
          <p className="text-xl text-muted mb-6">
            Personalized recommendations for a healthier you
          </p>
          <button
            onClick={handleDownload}
            className="btn-secondary hover-scale inline-flex items-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>Download Report</span>
          </button>
        </div>

        {/* Health Score Card */}
        <div className="glass-card p-8 mb-8 shadow-large text-center animate-slideInUp stagger-1">
          <h2 className="text-2xl font-bold text-default mb-4">Your Health Score</h2>
          <div className="relative inline-block">
            <div className="w-40 h-40 rounded-full gradient-accent flex items-center justify-center shadow-user animate-pulse">
              <div className="w-36 h-36 rounded-full bg-[var(--bg-primary)] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-default">{report.healthScore}</div>
                  <div className="text-sm text-muted">out of 100</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Assessment */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-2">
          <div className="flex items-start mb-4">
            <Heart className="w-6 h-6 text-[var(--primary-teal)] mr-3 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-default mb-4">Overall Assessment</h2>
              <p className="text-lg text-muted leading-relaxed">{report.overallAssessment}</p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-3">
          <div className="flex items-start mb-6">
            <Brain className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-default">Key Insights</h2>
          </div>
          <div className="space-y-4">
            {report.keyInsights.map((insight, index) => (
              <div key={index} className="flex items-start p-4 bg-surface rounded-xl">
                <CheckCircle className="w-5 h-5 text-[var(--primary-teal)] mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-default">{insight}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Routine */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-4">
          <div className="flex items-start mb-6">
            <Clock className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-default">Daily Routine</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-surface rounded-xl">
              <div className="flex items-center mb-3">
                <Sun className="w-5 h-5 text-[var(--primary-teal)] mr-2" />
                <h3 className="font-bold text-default">Morning</h3>
              </div>
              <p className="text-muted text-sm">{report.dailyRoutine.morning}</p>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <div className="flex items-center mb-3">
                <Coffee className="w-5 h-5 text-[var(--primary-teal)] mr-2" />
                <h3 className="font-bold text-default">Afternoon</h3>
              </div>
              <p className="text-muted text-sm">{report.dailyRoutine.afternoon}</p>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <div className="flex items-center mb-3">
                <Moon className="w-5 h-5 text-[var(--primary-teal)] mr-2" />
                <h3 className="font-bold text-default">Evening</h3>
              </div>
              <p className="text-muted text-sm">{report.dailyRoutine.evening}</p>
            </div>
          </div>
        </div>

        {/* Nutrition Plan */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-5">
          <div className="flex items-start mb-6">
            <Utensils className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-default">Nutrition Plan</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🍳 Breakfast</h3>
              <ul className="space-y-2">
                {report.nutritionPlan.breakfast.map((item, index) => (
                  <li key={index} className="text-muted text-sm flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🥗 Lunch</h3>
              <ul className="space-y-2">
                {report.nutritionPlan.lunch.map((item, index) => (
                  <li key={index} className="text-muted text-sm flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🍽️ Dinner</h3>
              <ul className="space-y-2">
                {report.nutritionPlan.dinner.map((item, index) => (
                  <li key={index} className="text-muted text-sm flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🍎 Snacks & Hydration</h3>
              <p className="text-sm text-muted mb-3"><strong>Snacks:</strong></p>
              <ul className="space-y-1 mb-4">
                {report.nutritionPlan.snacks.map((snack, index) => (
                  <li key={index} className="text-muted text-sm">• {snack}</li>
                ))}
              </ul>
              <p className="text-sm text-muted"><strong>💧 Hydration:</strong> {report.nutritionPlan.hydration}</p>
            </div>
          </div>
        </div>

        {/* Exercise Plan */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInLeft">
          <div className="flex items-start mb-6">
            <Dumbbell className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-default">Exercise Plan</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-surface rounded-xl hover-lift">
              <h3 className="font-bold text-default mb-2">🏃 Cardio</h3>
              <p className="text-sm text-muted mb-2"><strong>{report.exercisePlan.cardio.activity}</strong></p>
              <p className="text-xs text-muted mb-1">Frequency: {report.exercisePlan.cardio.frequency}</p>
              <p className="text-xs text-muted mb-3">Duration: {report.exercisePlan.cardio.duration}</p>
              <p className="text-sm text-muted">{report.exercisePlan.cardio.benefits}</p>
            </div>
            <div className="p-6 bg-surface rounded-xl hover-lift">
              <h3 className="font-bold text-default mb-2">💪 Strength</h3>
              <p className="text-sm text-muted mb-2"><strong>{report.exercisePlan.strength.activity}</strong></p>
              <p className="text-xs text-muted mb-1">Frequency: {report.exercisePlan.strength.frequency}</p>
              <p className="text-xs text-muted mb-3">Duration: {report.exercisePlan.strength.duration}</p>
              <p className="text-sm text-muted">{report.exercisePlan.strength.benefits}</p>
            </div>
            <div className="p-6 bg-surface rounded-xl hover-lift">
              <h3 className="font-bold text-default mb-2">🧘 Flexibility</h3>
              <p className="text-sm text-muted mb-2"><strong>{report.exercisePlan.flexibility.activity}</strong></p>
              <p className="text-xs text-muted mb-1">Frequency: {report.exercisePlan.flexibility.frequency}</p>
              <p className="text-xs text-muted mb-3">Duration: {report.exercisePlan.flexibility.duration}</p>
              <p className="text-sm text-muted">{report.exercisePlan.flexibility.benefits}</p>
            </div>
          </div>
        </div>

        {/* Sleep Optimization */}
        <div className="glass-card p-8 mb-8 shadow-large animate-slideInRight">
          <div className="flex items-start mb-6">
            <Moon className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-default">Sleep Optimization</h2>
          </div>
          <div className="space-y-6">
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🕐 Recommended Schedule</h3>
              <p className="text-muted">{report.sleepOptimization.sleepSchedule}</p>
            </div>
            <div className="p-6 bg-surface rounded-xl">
              <h3 className="font-bold text-default mb-3">🌙 Bedtime Routine</h3>
              <ul className="space-y-2">
                {report.sleepOptimization.bedtimeRoutine.map((step, index) => (
                  <li key={index} className="text-muted flex items-start">
                    <CheckCircle className="w-4 h-4 text-[var(--primary-teal)] mr-2 mt-0.5 flex-shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            {report.sleepOptimization.sleepEnvironment && (
              <div className="p-6 bg-surface rounded-xl">
                <h3 className="font-bold text-default mb-3">🛏️ Sleep Environment</h3>
                <ul className="space-y-2">
                  {report.sleepOptimization.sleepEnvironment.map((tip, index) => (
                    <li key={index} className="text-muted flex items-start">
                      <CheckCircle className="w-4 h-4 text-[var(--primary-teal)] mr-2 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Goals */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="glass-card p-8 shadow-large animate-slideInLeft stagger-2">
            <div className="flex items-start mb-6">
              <Target className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-default">Short-Term Goals</h2>
            </div>
            <div className="space-y-3">
              {report.shortTermGoals.map((goal, index) => (
                <div key={index} className="flex items-start p-4 bg-surface rounded-xl">
                  <ArrowRight className="w-5 h-5 text-[var(--primary-teal)] mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-muted">{goal}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 shadow-large animate-slideInRight stagger-2">
            <div className="flex items-start mb-6">
              <TrendingUp className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-default">Long-Term Goals</h2>
            </div>
            <div className="space-y-3">
              {report.longTermGoals.map((goal, index) => (
                <div key={index} className="flex items-start p-4 bg-surface rounded-xl">
                  <ArrowRight className="w-5 h-5 text-[var(--primary-teal)] mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-muted">{goal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Warnings (if any) */}
        {report.warnings && report.warnings.length > 0 && (
          <div className="glass-card p-8 mb-8 shadow-large border-2 border-[var(--primary-teal)] animate-slideInUp">
            <div className="flex items-start">
              <AlertCircle className="w-6 h-6 text-[var(--primary-teal)] mr-3 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-default mb-4">Important Notes</h2>
                <div className="space-y-3">
                  {report.warnings.map((warning, index) => (
                    <div key={index} className="p-4 bg-surface rounded-xl">
                      <p className="text-muted">{warning}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Encouragement */}
        <div className="glass-card p-8 mb-8 shadow-large text-center gradient-accent animate-slideInUp">
          <Sparkles className="w-8 h-8 text-white mx-auto mb-4" />
          <p className="text-xl text-white leading-relaxed font-medium">{report.encouragement}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link 
            href="/wellness-analyzer"
            className="btn-secondary hover-scale inline-flex items-center space-x-2"
          >
            <ArrowRight className="w-5 h-5" />
            <span>Take Another Assessment</span>
          </Link>
          <Link 
            href="/"
            className="btn-primary hover-scale inline-flex items-center space-x-2"
          >
            <Home className="w-5 h-5" style={{color: 'white'}} />
            <span style={{color: 'white'}}>Back to Home</span>
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="glass-card p-6 shadow-medium text-center">
          <p className="text-sm text-muted">
            This wellness report is for informational purposes only and does not replace professional medical advice, 
            diagnosis, or treatment. Always consult with qualified healthcare providers regarding your health concerns.
          </p>
        </div>
      </div>

      <SiteFooter />
    </main>
  )
}
