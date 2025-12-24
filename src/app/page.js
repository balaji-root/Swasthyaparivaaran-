import Link from 'next/link'
import { Sparkles, Brain, Shield, TrendingUp, ArrowRight, Moon, Frown, AlertTriangle, Zap, Heart, MessageCircle, Lightbulb, Lock, Clock, Activity } from 'lucide-react'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'

export default function Home() {
  return (
    <main className="min-h-screen bg-app-gradient flex flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-20 md:py-32 pt-24 md:pt-32 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 mb-6 animate-slideInUp">
              <Sparkles className="w-4 h-4 text-[var(--primary-purple)] animate-pulse" />
              <span className="text-sm font-medium text-muted">AI-Powered Mental Health Support</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-default mb-6 leading-tight animate-slideInUp stagger-1 px-2">
              Your Mental Health{' '}
              <span className="block sm:inline">
                Companion
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted mb-10 max-w-3xl mx-auto leading-relaxed animate-slideInUp stagger-2 px-4">
              Take the first step towards understanding your mental well-being with Swasthyaparivaaran. 
              Compassionate, evidence-based support whenever you need it.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center animate-slideInUp stagger-3 px-4 w-full max-w-2xl mx-auto">
              <Link 
                href="/tests-new" 
                className="btn-primary px-6 sm:px-10 py-4 text-base sm:text-lg font-semibold hover-scale inline-flex items-center justify-center space-x-2 w-full sm:w-auto touch-manipulation"
              >
                <span style={{color: 'white'}}>Start Your Assessment</span>
                <ArrowRight className="w-5 h-5" style={{color: 'white'}} />
              </Link>
              
              <Link 
                href="/companion" 
                className="btn-secondary px-6 sm:px-10 py-4 text-base sm:text-lg font-semibold hover-scale inline-flex items-center justify-center space-x-2 border-2 w-full sm:w-auto touch-manipulation"
              >
                <Moon className="w-5 h-5" />
                <span className="truncate">Chat with AI Companion</span>
              </Link>
            </div>
          </div>

          {/* Featured Wellness Analyzer */}
          <div className="max-w-4xl mx-auto mb-16 animate-slideInUp stagger-4 px-4">
            <Link href="/wellness-analyzer" className="group">
              <div className="glass-card p-6 sm:p-8 hover-lift shadow-large hover:shadow-user transition-all duration-300 border-2 border-transparent hover:border-[var(--primary-teal)] touch-manipulation">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-accent rounded-full flex items-center justify-center shadow-user animate-float flex-shrink-0">
                    <Activity className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center space-x-2 mb-2">
                      <Sparkles className="w-4 h-4 text-[var(--primary-purple)]" />
                      <span className="text-xs font-semibold text-[var(--primary-purple)] uppercase tracking-wide">New Feature</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-default mb-2">Complete Wellness Analyzer</h3>
                    <p className="text-muted text-sm sm:text-base md:text-lg leading-relaxed mb-4">
                      Get a comprehensive health report with personalized diet, exercise, sleep, and mental wellness recommendations powered by AI
                    </p>
                    <div className="inline-flex items-center space-x-2 text-[var(--primary-teal)] font-semibold group-hover:translate-x-2 transition-transform duration-200">
                      <span className="text-sm sm:text-base">Start Your Wellness Journey</span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Quick Assessment Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Link href="/tests-new/depression" className="group animate-slideInUp stagger-1">
              <div className="glass-card p-6 hover-lift shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mb-4 mx-auto shadow-user animate-float">
                  <Frown className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-default mb-2 text-center">Depression</h3>
                <p className="text-muted text-sm text-center">PHQ-9 screening for depression symptoms</p>
              </div>
            </Link>

            <Link href="/tests-new/anxiety" className="group animate-slideInUp stagger-2">
              <div className="glass-card p-6 hover-lift shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mb-4 mx-auto shadow-user animate-float" style={{animationDelay: '0.2s'}}>
                  <AlertTriangle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-default mb-2 text-center">Anxiety</h3>
                <p className="text-muted text-sm text-center">GAD-7 assessment for anxiety levels</p>
              </div>
            </Link>

            <Link href="/tests-new/adhd" className="group animate-slideInUp stagger-3">
              <div className="glass-card p-6 hover-lift shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mb-4 mx-auto shadow-user animate-float" style={{animationDelay: '0.4s'}}>
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-default mb-2 text-center">ADHD</h3>
                <p className="text-muted text-sm text-center">Adult ADHD self-report scale</p>
              </div>
            </Link>

            <Link href="/companion" className="group animate-slideInUp stagger-4">
              <div className="glass-card p-6 hover-lift shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-14 h-14 gradient-accent rounded-full flex items-center justify-center mb-4 mx-auto shadow-user animate-float" style={{animationDelay: '0.6s'}}>
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-default mb-2 text-center">AI Companion</h3>
                <p className="text-muted text-sm text-center">Chat with Swasthyaparivaaran for support</p>
              </div>
            </Link>
          </div>

          {/* Features Section */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-24 px-4">
            <div className="glass-card p-6 sm:p-8 shadow-medium hover-lift animate-slideInLeft">
              <div className="w-14 h-14 sm:w-16 sm:h-16 gradient-accent rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-user">
                <Brain className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-default mb-3 sm:mb-4 text-center">AI-Powered Insights</h3>
              <p className="text-muted text-sm sm:text-base text-center leading-relaxed">Get personalized, compassionate recommendations based on clinically-validated assessments.</p>
            </div>

            <div className="glass-card p-6 sm:p-8 shadow-medium hover-lift animate-slideInUp stagger-2">
              <div className="w-14 h-14 sm:w-16 sm:h-16 gradient-accent rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-user">
                <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-default mb-3 sm:mb-4 text-center">Safe & Private</h3>
              <p className="text-muted text-sm sm:text-base text-center leading-relaxed">Your privacy is our priority. All assessments are confidential and secure.</p>
            </div>

            <div className="glass-card p-6 sm:p-8 shadow-medium hover-lift animate-slideInRight stagger-2 sm:col-span-2 md:col-span-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 gradient-accent rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-user">
                <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-default mb-3 sm:mb-4 text-center">Compassionate Care</h3>
              <p className="text-muted text-sm sm:text-base text-center leading-relaxed">Designed with empathy and understanding for your mental health journey.</p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 sm:mt-24 mb-12 animate-slideInUp stagger-4 px-4">
            <div className="glass-card p-4 sm:p-6 text-center animate-shimmer">
              <p className="text-xs sm:text-sm text-muted flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
                <span className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-[var(--primary-purple)]" />
                  <span>Trusted by mental health professionals</span>
                </span>
                <span className="hidden sm:inline text-[var(--primary-purple)]">•</span>
                <span className="flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-[var(--primary-purple)]" />
                  <span>Built with clinical expertise</span>
                </span>
                <span className="hidden sm:inline text-[var(--primary-purple)]">•</span>
                <span className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[var(--primary-purple)]" />
                  <span>Always here to support you</span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </main>
  )
}
