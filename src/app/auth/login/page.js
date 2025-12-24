"use client"

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../../lib/supabaseClient'
import { Eye, EyeOff } from 'lucide-react'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    // Check for success message from password reset
    const message = searchParams.get('message')
    if (message === 'password_updated') {
      setSuccess('Password updated successfully! Please log in with your new password.')
    }
  }, [searchParams])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      // Check if user has completed their profile
      if (data.user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('date_of_birth, gender, phone_number')
          .eq('id', data.user.id)
          .single()
        
        // If profile is incomplete or doesn't exist, redirect to account page
        const hasMinimalInfo = !profile || (!profile.date_of_birth && !profile.gender && !profile.phone_number)
        
        if (hasMinimalInfo) {
          // New user - redirect to account page to complete profile
          router.push('/account?welcome=true')
          return
        }
      }
      
      // Get redirect URL from query params or default to home
      const redirect = searchParams.get('redirect') || '/'
      router.push(redirect)
    }
  }

  return (
    <div className="min-h-screen bg-app-gradient flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-md bg-card-strong border border-default rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-default mb-2">Welcome back</h1>
          <p className="text-sm sm:text-base text-muted">Log in to continue</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default placeholder:text-muted focus:outline-none focus:border-[var(--accent)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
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
            className="w-full gradient-accent text-white py-3.5 sm:py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50 touch-manipulation text-base"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>
        <div className="text-center mt-4 space-y-2">
          <p className="text-xs sm:text-sm text-muted">
            <Link href="/auth/forgot-password" className="text-[var(--accent)] hover:text-white hover:gradient-accent px-1 rounded-full">
              Forgot password?
            </Link>
          </p>
          <p className="text-sm text-muted">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="text-[var(--accent)] hover:text-white hover:gradient-accent px-1 rounded-full">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-muted">Loading...</div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
