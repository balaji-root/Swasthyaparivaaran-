"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '../../../lib/supabaseClient'
import { Eye, EyeOff } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: ""
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    try {
      // Validate required fields
      if (!formData.fullName.trim()) {
        setError("Please enter your full name")
        setLoading(false)
        return
      }

      // Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (authError) {
        setError(authError.message)
        setLoading(false)
        return
      }

      // Check if email confirmation is required
      if (authData.user && !authData.session) {
        // Email confirmation required
        setSuccess('Account created! Please check your email to verify your account. After verification, log in to complete your profile.')
        setLoading(false)
        return
      }

      // User created successfully
      if (authData.user) {
        setSuccess('Account created! Redirecting to complete your profile...')
        setTimeout(() => {
          router.push('/account?welcome=true')
        }, 2000)
      }
    } catch (err) {
      console.error('Signup error:', err)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-app-gradient flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-md bg-card-strong border border-default rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-default mb-2">Create account</h1>
          <p className="text-sm sm:text-base text-muted">Start your wellness journey</p>
        </div>
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default placeholder:text-muted focus:outline-none focus:border-[var(--accent)]"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default placeholder:text-muted focus:outline-none focus:border-[var(--accent)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Password *</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-card border border-default text-default placeholder:text-muted focus:outline-none focus:border-[var(--accent)]"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-default transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {success && <p className="text-sm text-green-400">{success}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-accent text-white py-3.5 sm:py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50 touch-manipulation text-base sm:text-base"
          >
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
        <div className="text-center mt-4 space-y-2">
          <p className="text-xs sm:text-sm text-muted">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-[var(--accent)] hover:text-white hover:gradient-accent px-1 rounded-full">
              Log in
            </Link>
          </p>
          <p className="text-sm text-muted">
            <Link href="/auth/forgot-password" className="text-[var(--accent)] hover:text-white hover:gradient-accent px-1 rounded-full">
              Forgot password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}


