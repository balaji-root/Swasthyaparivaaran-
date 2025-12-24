import Link from 'next/link'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'

export default function YouthTestPage() {
  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-4xl mx-auto px-6 py-12 pt-28">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-slideInUp">
          <div className="w-20 h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-user animate-pulse">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-default mb-4">
            Teen & Young Adult Mental Health
          </h1>
          <p className="text-xl text-muted mb-2">Ages 13-25 Specialized Assessment</p>
          <div className="flex items-center justify-center gap-2 text-[var(--accent)] mb-8">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">Coming Soon</span>
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="glass-card p-6 shadow-medium hover-lift animate-slideInUp stagger-1">
            <div className="w-12 h-12 gradient-accent rounded-2xl flex items-center justify-center mb-4 shadow-user">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-default mb-3">Age-Appropriate Assessment</h3>
            <p className="text-muted leading-relaxed">
              Specially designed questions and evaluation criteria tailored for teenagers and young adults, 
              addressing unique developmental challenges.
            </p>
          </div>

          <div className="glass-card p-6 shadow-medium hover-lift animate-slideInUp stagger-2">
            <div className="w-12 h-12 gradient-accent rounded-2xl flex items-center justify-center mb-4 shadow-user">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-default mb-3">Compassionate AI Analysis</h3>
            <p className="text-muted leading-relaxed">
              AI-powered insights that understand the unique mental health landscape of youth, 
              with recommendations designed for young people.
            </p>
          </div>
        </div>

        {/* Coming Soon Message */}
        <div className="glass-card p-8 text-center shadow-medium mb-8 animate-slideInUp stagger-3">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-default mb-4">
              We&apos;re Building Something Special
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Our team is carefully developing this assessment with input from mental health professionals 
              who specialize in adolescent and young adult care. We&apos;re committed to creating a safe, 
              supportive, and effective tool for young people.
            </p>
            <div className="inline-flex items-center gap-2 text-[var(--accent)] font-medium">
              <div className="animate-pulse w-2 h-2 bg-[var(--accent)] rounded-full"></div>
              <span>In Development</span>
              <div className="animate-pulse w-2 h-2 bg-[var(--accent)] rounded-full"></div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-slideInUp stagger-4">
          <p className="text-muted mb-6">In the meantime, explore our other assessments</p>
          <Link 
            href="/tests-new" 
            className="btn-primary px-8 py-4 inline-flex items-center space-x-2 hover-scale shadow-user"
          >
            <span style={{color: 'white'}}>View All Assessments</span>
            <ArrowRight className="w-5 h-5" style={{color: 'white'}} />
          </Link>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}









