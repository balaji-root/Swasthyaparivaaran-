import Link from 'next/link'
import { Heart, CheckCircle, Brain, Lock, Users, AlertTriangle, Lightbulb } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-4xl mx-auto px-6 py-12 pt-28">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-default mb-4">
            About Swasthyaparivaaran
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
            Empowering individuals to understand and care for their mental health through 
            compassionate, AI-powered assessments and personalized support.
          </p>
        </div>

        {/* Mission Section */}
        <div className="glass-card p-8 mb-8 shadow-medium">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">Our Mission</h2>
          </div>
          <p className="text-lg text-muted leading-relaxed mb-4">
            At Swasthyaparivaaran, we believe that mental health is just as important as physical health. 
            Our mission is to make mental health support accessible, compassionate, and personalized 
            for everyone who needs it.
          </p>
          <p className="text-lg text-muted leading-relaxed">
            We understand that taking the first step toward mental health awareness can be challenging. 
            That&apos;s why we&apos;ve created a safe, supportive environment where you can explore your mental 
            well-being at your own pace, with guidance from clinically-validated assessments and 
            AI-powered insights.
          </p>
        </div>

        {/* What We Offer */}
        <div className="glass-card p-8 mb-8 shadow-medium">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">What We Offer</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3 text-lg">Clinical Assessments</h3>
              <p className="text-muted leading-relaxed">
                Access to scientifically-validated mental health screening tools, including PHQ-9 for depression, 
                GAD-7 for anxiety, and other specialized assessments for various mental health conditions.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3 text-lg">AI-Powered Insights</h3>
              <p className="text-muted leading-relaxed">
                Personalized analysis and recommendations based on your assessment responses, 
                providing compassionate guidance tailored to your unique situation.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3 text-lg">Educational Resources</h3>
              <p className="text-muted leading-relaxed">
                Comprehensive information about mental health conditions, self-care strategies, 
                and guidance on when and how to seek professional help.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3 text-lg">Crisis Support</h3>
              <p className="text-muted leading-relaxed">
                Immediate access to crisis resources and emergency contact information for 
                those experiencing severe mental health challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="glass-card p-8 mb-8 shadow-medium">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">Our Values</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1" style={{backgroundColor:'var(--ring)'}}>
                <span className="font-semibold text-sm" style={{color:'var(--accent)'}}>1</span>
              </div>
              <div>
                <h3 className="font-semibold text-default mb-2">Compassion First</h3>
                <p className="text-muted leading-relaxed">
                  We approach mental health with empathy, understanding, and without judgment. 
                  Every interaction is designed to be supportive and caring.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1" style={{backgroundColor:'var(--ring)'}}>
                <span className="font-semibold text-sm" style={{color:'var(--accent-2)'}}>2</span>
              </div>
              <div>
                <h3 className="font-semibold text-default mb-2">Privacy & Security</h3>
                <p className="text-muted leading-relaxed">
                  Your privacy is our priority. All assessments and personal information are 
                  handled with the utmost care and security.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1" style={{backgroundColor:'var(--ring)'}}>
                <span className="font-semibold text-sm" style={{color:'var(--accent-3)'}}>3</span>
              </div>
              <div>
                <h3 className="font-semibold text-default mb-2">Evidence-Based Approach</h3>
                <p className="text-muted leading-relaxed">
                  We use clinically-validated assessment tools and evidence-based practices 
                  to provide accurate, reliable mental health information.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1" style={{backgroundColor:'var(--ring)'}}>
                <span className="font-semibold text-sm" style={{color:'var(--accent)'}}>4</span>
              </div>
              <div>
                <h3 className="font-semibold text-default mb-2">Accessibility</h3>
                <p className="text-muted leading-relaxed">
                  We believe mental health support should be available to everyone. 
                  Our platform is designed to be accessible, user-friendly, and free to use.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Disclaimer */}
        <div className="rounded-xl p-6 mb-8 border border-default bg-card">
          <div className="flex items-start">
            <div className="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style={{backgroundColor:'var(--ring)'}}>
              <svg className="w-4 h-4" style={{color:'var(--accent)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-default mb-2">Important Disclaimer</h3>
              <p className="text-muted text-sm leading-relaxed">
                MindCare is designed to provide educational information and screening tools for mental health awareness. 
                Our assessments are not a substitute for professional medical diagnosis, treatment, or advice. 
                Always consult with qualified healthcare professionals for personalized medical guidance. 
                If you&apos;re experiencing severe symptoms or thoughts of self-harm, please seek immediate professional help.
              </p>
            </div>
          </div>
        </div>

        {/* Technology */}
        <div className="glass-card p-8 mb-8 shadow-medium">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">Our Technology</h2>
          </div>
          <p className="text-lg text-muted leading-relaxed mb-4">
            Swasthyaparivaaran leverages advanced AI technology to provide personalized mental health insights. 
            Our platform uses Google&apos;s Gemini AI to analyze assessment responses and generate 
            compassionate, tailored recommendations.
          </p>
          <p className="text-lg text-muted leading-relaxed">
            We combine cutting-edge technology with clinical expertise to create a supportive 
            environment for mental health exploration and self-awareness.
          </p>
        </div>

        {/* Get Started */}
        <div className="glass-card p-8 text-center shadow-medium">
          <h2 className="text-2xl font-semibold text-default mb-4">Ready to Start Your Journey?</h2>
          <p className="text-muted mb-6 leading-relaxed">
            Take the first step toward understanding your mental health with our compassionate assessments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/tests" 
              className="btn-primary px-8 py-3 hover-scale"
            >
              Take an Assessment
            </Link>
            <Link 
              href="/resources" 
              className="btn-secondary px-8 py-3 hover-scale border-2"
            >
              Explore Resources
            </Link>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}

