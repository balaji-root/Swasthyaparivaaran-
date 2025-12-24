"use client"

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../../lib/supabaseClient'
import { Eye, EyeOff, Lock } from 'lucide-react'

function ResetPasswordForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [verifyingToken, setVerifyingToken] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isValidSession, setIsValidSession] = useState(false)

  useEffect(() => {
    const handlePasswordReset = async () => {
      try {
        // Check for error in URL first
        const errorParam = searchParams.get('error')
        const errorDescription = searchParams.get('error_description')
        const errorCode = searchParams.get('error_code')

        if (errorParam) {
          console.error('Reset password error:', { errorParam, errorDescription, errorCode })
          
          if (errorCode === 'otp_expired') {
            setError('This password reset link has expired. Please request a new one.')
          } else if (errorDescription) {
            setError(decodeURIComponent(errorDescription.replace(/\+/g, ' ')))
          } else {
            setError('Invalid or expired reset link. Please request a new one.')
          }
          setVerifyingToken(false)
          return
        }

        // Check if we have tokens in the hash
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        const accessToken = hashParams.get('access_token')
        const refreshToken = hashParams.get('refresh_token')
        const type = hashParams.get('type')

        console.log('Hash params:', { hasAccessToken: !!accessToken, type })

        if (type === 'recovery' && accessToken) {
          // Set the session with the tokens from the URL
          const { data, error: sessionError } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || ''
          })

          if (sessionError) {
            console.error('Session error:', sessionError)
            setError('Failed to verify reset link. Please request a new one.')
          } else if (data.session) {
            console.log('Session established successfully')
            setIsValidSession(true)
            // Clear the hash to clean up the URL
            window.history.replaceState(null, '', window.location.pathname)
          } else {
            setError('Invalid reset link. Please request a new one.')
          }
        } else {
          // Check if user already has a valid session
          const { data: { session } } = await supabase.auth.getSession()
          if (session) {
            console.log('Existing valid session found')
            setIsValidSession(true)
          } else {
            setError('Invalid or expired reset link. Please request a new one.')
          }
        }
      } catch (err) {
        console.error('Error handling password reset:', err)
        setError('An error occurred. Please try again.')
      } finally {
        setVerifyingToken(false)
      }
    }

    handlePasswordReset()
  }, [searchParams])

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    // Validate password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setLoading(true)

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      })

      if (error) {
        setError(error.message)
      } else {
        setSuccess('Password updated successfully! Redirecting to login...')
        
        // Sign out the user to clear the session
        await supabase.auth.signOut()
        
        setTimeout(() => {
          router.push('/auth/login?message=password_updated')
        }, 2000)
      }
    } catch (err) {
      console.error('Update password error:', err)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Show loading state while verifying token
  if (verifyingToken) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-md bg-card-strong border border-default rounded-2xl p-6 sm:p-8 backdrop-blur-sm text-center">
          <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Lock className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-xl font-semibold text-default mb-2">Verifying reset link...</h2>
          <p className="text-muted">Please wait</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-app-gradient flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-md bg-card-strong border border-default rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
        <div className="text-center mb-6">
          <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-default mb-2">Set New Password</h1>
          <p className="text-sm sm:text-base text-muted">{isValidSession ? 'Enter your new password below' : 'Reset link expired'}</p>
        </div>

        {!isValidSession && error && (
          <div className="space-y-4">
            <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
            <Link 
              href="/auth/forgot-password"
              className="w-full block text-center gradient-accent text-white py-3 rounded-xl font-semibold shadow-lg transition-all"
            >
              Request New Link
            </Link>
            <div className="text-center">
              <Link 
                href="/auth/login" 
                className="text-sm text-muted hover:text-default transition-colors"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}

        {isValidSession && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1">New Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          <div>
            <label className="block text-sm text-muted mb-1">Confirm New Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-card border border-default text-default placeholder:text-muted focus:outline-none focus:border-[var(--accent)]"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-default transition-colors"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}
          
          {success && (
            <div className="p-3 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 text-sm">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-accent text-white py-3.5 sm:py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50 transition-all touch-manipulation text-base"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
        )}

        {isValidSession && (
        <div className="mt-6 text-center">
          <Link 
            href="/auth/login" 
            className="text-sm text-muted hover:text-default transition-colors"
          >
            Back to Login
          </Link>
        </div>
        )}
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-muted">Loading...</div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  )
}
