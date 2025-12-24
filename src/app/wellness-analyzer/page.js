'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { User, Moon, Utensils, Dumbbell, Briefcase, Heart, ArrowRight, ArrowLeft } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function WellnessAnalyzerPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [userInfo, setUserInfo] = useState({
    age: '',
    gender: '',
    occupation: '',
    sleepHours: '',
    sleepQuality: '',
    exerciseFrequency: '',
    exerciseType: '',
    dietType: '',
    waterIntake: '',
    stressLevel: '',
    workLifeBalance: '',
    energyLevel: '',
    moodLevel: ''
  })

  const handleInputChange = (field, value) => {
    setUserInfo(prev => ({ ...prev, [field]: value }))
  }

  const isStepComplete = () => {
    switch(currentStep) {
      case 1:
        return userInfo.age && userInfo.gender && userInfo.occupation
      case 2:
        return userInfo.sleepHours && userInfo.sleepQuality
      case 3:
        return userInfo.exerciseFrequency && userInfo.dietType && userInfo.waterIntake
      case 4:
        return userInfo.stressLevel && userInfo.workLifeBalance && userInfo.energyLevel && userInfo.moodLevel
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!isStepComplete()) {
      alert('Please complete all fields before submitting.')
      return
    }

    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/wellness-analyzer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userInfo),
      })

      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('wellnessReport', JSON.stringify(data))
        router.push('/wellness-results')
      } else {
        alert('Failed to analyze your wellness profile. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting wellness data:', error)
      alert('There was an error processing your information. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / 4) * 100

  return (
    <main className="min-h-screen bg-app-gradient flex flex-col">
      <SiteHeader />

      <div className="flex-1 max-w-4xl mx-auto px-6 py-12 pt-24 md:pt-32 w-full">
        {/* Header */}
        <div className="text-center mb-8 animate-slideInUp">
          <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user animate-float">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-default mb-2">
            Wellness Analyzer
          </h1>
          <p className="text-lg text-muted mb-4">
            Get personalized health recommendations based on your lifestyle
          </p>
          <p className="text-muted">
            Step {currentStep} of 4
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 animate-slideInUp stagger-1">
          <div className="w-full bg-card rounded-full h-3 border border-default">
            <div 
              className="h-3 rounded-full transition-all duration-500 bg-gradient-to-r from-purple-500 to-teal-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-2">
            <div className="flex items-center mb-6">
              <User className="w-6 h-6 text-[var(--primary-teal)] mr-3" />
              <h2 className="text-2xl font-semibold text-default">Basic Information</h2>
            </div>

            <div className="space-y-6">
              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Age Range</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['18-25', '26-35', '36-45', '46-55', '56-65', '65+'].map((age) => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => handleInputChange('age', age)}
                      className={`p-4 rounded-xl border-3 transition-all duration-200 hover-scale ${
                        userInfo.age === age
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium">{age}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Gender</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Male', 'Female', 'Other'].map((gender) => (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => handleInputChange('gender', gender)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.gender === gender
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium">{gender}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Occupation Type */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Occupation Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Desk Job', 'Active/Physical', 'Student', 'Homemaker'].map((occupation) => (
                    <button
                      key={occupation}
                      type="button"
                      onClick={() => handleInputChange('occupation', occupation)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.occupation === occupation
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium">{occupation}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Sleep */}
        {currentStep === 2 && (
          <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-2">
            <div className="flex items-center mb-6">
              <Moon className="w-6 h-6 text-[var(--primary-teal)] mr-3" />
              <h2 className="text-2xl font-semibold text-default">Sleep Patterns</h2>
            </div>

            <div className="space-y-6">
              {/* Sleep Hours */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Average Sleep Hours</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {['< 4 hrs', '4-5 hrs', '5-6 hrs', '6-7 hrs', '7-8 hrs', '8-9 hrs', '9+ hrs'].map((hours) => (
                    <button
                      key={hours}
                      type="button"
                      onClick={() => handleInputChange('sleepHours', hours)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.sleepHours === hours
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{hours}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sleep Quality */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Sleep Quality</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {['Very Poor', 'Poor', 'Fair', 'Good', 'Excellent'].map((quality) => (
                    <button
                      key={quality}
                      type="button"
                      onClick={() => handleInputChange('sleepQuality', quality)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.sleepQuality === quality
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium">{quality}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Diet & Exercise */}
        {currentStep === 3 && (
          <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-2">
            <div className="flex items-center mb-6">
              <Dumbbell className="w-6 h-6 text-[var(--primary-teal)] mr-3" />
              <h2 className="text-2xl font-semibold text-default">Diet & Exercise</h2>
            </div>

            <div className="space-y-6">
              {/* Exercise Frequency */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Exercise Frequency</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Never', '1-2 days/week', '3-4 days/week', '5-6 days/week', 'Daily'].map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => handleInputChange('exerciseFrequency', freq)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.exerciseFrequency === freq
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{freq}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Diet Type */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Diet Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Regular', 'Vegetarian', 'Vegan', 'Low-carb', 'High-protein', 'Other'].map((diet) => (
                    <button
                      key={diet}
                      type="button"
                      onClick={() => handleInputChange('dietType', diet)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.dietType === diet
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium">{diet}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Water Intake */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Daily Water Intake</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['< 2 glasses', '2-4 glasses', '5-7 glasses', '8+ glasses'].map((water) => (
                    <button
                      key={water}
                      type="button"
                      onClick={() => handleInputChange('waterIntake', water)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.waterIntake === water
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{water}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Mental Wellness */}
        {currentStep === 4 && (
          <div className="glass-card p-8 mb-8 shadow-large animate-slideInUp stagger-2">
            <div className="flex items-center mb-6">
              <Heart className="w-6 h-6 text-[var(--primary-teal)] mr-3" />
              <h2 className="text-2xl font-semibold text-default">Mental Wellness</h2>
            </div>

            <div className="space-y-6">
              {/* Stress Level */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Current Stress Level</label>
                <div className="grid grid-cols-5 gap-3">
                  {['Very Low', 'Low', 'Moderate', 'High', 'Very High'].map((stress) => (
                    <button
                      key={stress}
                      type="button"
                      onClick={() => handleInputChange('stressLevel', stress)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.stressLevel === stress
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{stress}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Work-Life Balance */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Work-Life Balance</label>
                <div className="grid grid-cols-5 gap-3">
                  {['Very Poor', 'Poor', 'Fair', 'Good', 'Excellent'].map((balance) => (
                    <button
                      key={balance}
                      type="button"
                      onClick={() => handleInputChange('workLifeBalance', balance)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.workLifeBalance === balance
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{balance}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Energy Level */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">Overall Energy Level</label>
                <div className="grid grid-cols-5 gap-3">
                  {['Very Low', 'Low', 'Moderate', 'High', 'Very High'].map((energy) => (
                    <button
                      key={energy}
                      type="button"
                      onClick={() => handleInputChange('energyLevel', energy)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.energyLevel === energy
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{energy}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood Level */}
              <div>
                <label className="block text-sm font-medium text-default mb-2">General Mood</label>
                <div className="grid grid-cols-5 gap-3">
                  {['Very Low', 'Low', 'Neutral', 'Good', 'Excellent'].map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => handleInputChange('moodLevel', mood)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover-scale ${
                        userInfo.moodLevel === mood
                          ? 'gradient-accent text-white shadow-user border-white ring-2 ring-white ring-offset-2'
                          : 'border-default hover:border-[var(--primary-teal)] hover:bg-surface text-default'
                      }`}
                    >
                      <span className="font-medium text-sm">{mood}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mb-8 animate-slideInUp stagger-3">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 inline-flex items-center space-x-2 ${
              currentStep === 1
                ? 'bg-card text-muted cursor-not-allowed border border-default'
                : 'btn-secondary hover-scale'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!isStepComplete()}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-200 inline-flex items-center space-x-2 ${
                !isStepComplete()
                  ? 'bg-card text-muted cursor-not-allowed border border-default'
                  : 'btn-primary hover-scale'
              }`}
            >
              <span style={{color: isStepComplete() ? 'white' : 'inherit'}}>Next</span>
              <ArrowRight className="w-5 h-5" style={{color: isStepComplete() ? 'white' : 'inherit'}} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isStepComplete() || isSubmitting}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-200 inline-flex items-center space-x-2 ${
                !isStepComplete() || isSubmitting
                  ? 'bg-card text-muted cursor-not-allowed border border-default'
                  : 'btn-primary hover-scale'
              }`}
            >
              <span style={{color: isStepComplete() && !isSubmitting ? 'white' : 'inherit'}}>
                {isSubmitting ? 'Analyzing...' : 'Get Wellness Report'}
              </span>
              <ArrowRight className="w-5 h-5" style={{color: isStepComplete() && !isSubmitting ? 'white' : 'inherit'}} />
            </button>
          )}
        </div>

        {/* Important Notice */}
        <div className="glass-card p-6 mb-8 shadow-medium animate-slideInUp stagger-4">
          <div className="flex items-start">
            <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center mr-3 flex-shrink-0 shadow-user">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-default mb-2">Privacy & Disclaimer</h3>
              <p className="text-muted text-sm leading-relaxed">
                Your information is used only to generate personalized wellness recommendations. 
                This is not medical advice and should not replace professional healthcare consultation.
              </p>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/" 
            className="text-[var(--primary-teal)] hover:text-[var(--primary-dark)] font-medium transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </div>

      <SiteFooter />
    </main>
  )
}
