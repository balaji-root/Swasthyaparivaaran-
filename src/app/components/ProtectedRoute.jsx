'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabaseClient'

export default function ProtectedRoute({ children, requireAuth = true }) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (requireAuth && !session) {
          // User is not authenticated, redirect to login
          router.push('/auth/login?redirect=' + encodeURIComponent(window.location.pathname))
          return
        }
        
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Auth check error:', error)
        if (requireAuth) {
          router.push('/auth/login')
        }
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (requireAuth && !session) {
        router.push('/auth/login')
      } else if (session) {
        setIsAuthenticated(true)
      }
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [router, requireAuth])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-200 border-t-blue-500"></div>
          </div>
          <p className="text-slate-600 font-medium">Checking authentication...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated && requireAuth) {
    return null // Will redirect via useEffect
  }

  return <>{children}</>
}
