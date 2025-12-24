'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '../../lib/supabaseClient'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { User, Calendar, Phone, Mail, Edit2, Save, X, FileText } from 'lucide-react'

function AccountContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [testHistory, setTestHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isNewUser, setIsNewUser] = useState(false)
  const [justVerified, setJustVerified] = useState(false)
  
  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '',
    gender: '',
    phone_number: '',
    emergency_contact_name: '',
    emergency_contact_phone: ''
  })

  useEffect(() => {
    // Check if user just verified email
    const verified = searchParams.get('verified')
    if (verified === 'true') {
      setJustVerified(true)
      setSuccess('✅ Email verified successfully! Please complete your profile below.')
    }
    
    checkUser()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/auth/login')
        return
      }

      setUser(user)
      await fetchProfile(user.id)
      await fetchTestHistory(user.id)
    } catch (err) {
      console.error('Error checking user:', err)
      setError('Failed to load user data')
    } finally {
      setLoading(false)
    }
  }

  const fetchProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()

      // If profile doesn't exist (PGRST116 error), create it
      if (error && error.code === 'PGRST116') {
        console.log('Profile not found, creating new profile...')
        
        // Get user info from auth
        const { data: { user: authUser }, error: userError } = await supabase.auth.getUser()
        
        if (userError || !authUser) {
          console.error('Failed to get user:', userError)
          setError('Unable to retrieve user information. Please try logging out and back in.')
          return
        }
        
        const userName = authUser?.user_metadata?.full_name || authUser?.email?.split('@')[0] || 'User'
        
        console.log('Creating profile for user:', { userId, userName, email: authUser?.email })
        
        // Create profile with better error handling
        const { data: newProfile, error: createError } = await supabase
          .from('user_profiles')
          .insert({
            id: userId,
            full_name: userName
          })
          .select()
          .single()

        if (createError) {
          console.error('Failed to create profile:', createError)
          console.error('Error details:', {
            message: createError?.message || 'No message',
            details: createError?.details || 'No details',
            hint: createError?.hint || 'No hint',
            code: createError?.code || 'No code'
          })
          
          // Check if it's an RLS policy error
          if (createError?.code === '42501' || createError?.message?.includes('policy')) {
            setError('Database security policy error. Please ensure RLS policies are set up correctly in Supabase.')
          } else if (createError?.code === '42P01') {
            setError('The user_profiles table does not exist. Please run the setup SQL script in Supabase.')
          } else if (createError?.code === '23505' || createError?.message?.includes('duplicate') || createError?.message?.includes('already exists')) {
            // Duplicate key - profile already exists, try to fetch it
            console.log('Profile already exists (duplicate key), retrying fetch...')
            
            // Wait a moment for any database triggers to complete
            await new Promise(resolve => setTimeout(resolve, 500))
            
            const { data: existingProfile, error: fetchError } = await supabase
              .from('user_profiles')
              .select('*')
              .eq('id', userId)
              .single()
            
            if (fetchError) {
              console.error('Failed to fetch existing profile:', fetchError)
              setError('Profile exists but cannot be loaded. Please try refreshing the page.')
              return
            }
            
            if (existingProfile) {
              console.log('Successfully fetched existing profile')
              setProfile(existingProfile)
              
              // Check if profile needs completion
              const hasMinimalInfo = !existingProfile.date_of_birth && !existingProfile.gender && !existingProfile.phone_number
              if (hasMinimalInfo) {
                setIsNewUser(true)
                setEditing(true)
              }
              
              setFormData({
                full_name: existingProfile.full_name || '',
                date_of_birth: existingProfile.date_of_birth || '',
                gender: existingProfile.gender || '',
                phone_number: existingProfile.phone_number || '',
                emergency_contact_name: existingProfile.emergency_contact_name || '',
                emergency_contact_phone: existingProfile.emergency_contact_phone || ''
              })
              return
            }
          } else {
            setError(`Unable to create profile: ${createError?.message || 'Unknown error'}. Please contact support.`)
          }
          return
        }

        // Use the newly created profile
        if (newProfile) {
          setProfile(newProfile)
          setIsNewUser(true)
          setEditing(true) // Auto-enable editing for new users
          setFormData({
            full_name: newProfile.full_name || '',
            date_of_birth: '',
            gender: '',
            phone_number: '',
            emergency_contact_name: '',
            emergency_contact_phone: ''
          })
        }
        return
      }

      if (error) {
        console.error('Profile fetch error:', error)
        setError('Failed to load profile. Please refresh the page.')
        return
      }

      if (data) {
        setProfile(data)
        
        // Check if this is essentially a new user (missing key info)
        const hasMinimalInfo = !data.date_of_birth && !data.gender && !data.phone_number
        if (hasMinimalInfo) {
          setIsNewUser(true)
        }
        
        setFormData({
          full_name: data.full_name || '',
          date_of_birth: data.date_of_birth || '',
          gender: data.gender || '',
          phone_number: data.phone_number || '',
          emergency_contact_name: data.emergency_contact_name || '',
          emergency_contact_phone: data.emergency_contact_phone || ''
        })
      }
    } catch (err) {
      console.error('Error fetching profile:', err)
      setError('An unexpected error occurred while loading your profile.')
    }
  }

  const fetchTestHistory = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) {
        console.error('Test history fetch error:', error)
        // Set empty array if table doesn't exist or query fails
        setTestHistory([])
        return
      }

      setTestHistory(data || [])
    } catch (err) {
      console.error('Error fetching test history:', err)
      setTestHistory([])
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      // Validate full name is provided
      if (!formData.full_name.trim()) {
        setError('Full name is required')
        setSaving(false)
        return
      }

      const { error } = await supabase
        .from('user_profiles')
        .update({
          full_name: formData.full_name,
          date_of_birth: formData.date_of_birth || null,
          gender: formData.gender || null,
          phone_number: formData.phone_number || null,
          emergency_contact_name: formData.emergency_contact_name || null,
          emergency_contact_phone: formData.emergency_contact_phone || null
        })
        .eq('id', user.id)

      if (error) {
        setError('Failed to update profile')
        console.error('Update error:', error)
        return
      }

      if (isNewUser) {
        setSuccess('Welcome! Your profile has been created successfully!')
        setIsNewUser(false)
      } else {
        setSuccess('Profile updated successfully!')
      }
      
      setEditing(false)
      await fetchProfile(user.id)
    } catch (err) {
      console.error('Save error:', err)
      setError('An unexpected error occurred')
    } finally {
      setSaving(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Not provided'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'severe':
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
      case 'moderate':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
      case 'mild':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
      case 'minimal':
      case 'low':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-200 border-t-blue-500"></div>
          </div>
          <p className="text-slate-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pt-20 sm:pt-28">
        {/* Page Header */}
        <div className="text-center mb-8 sm:mb-12 animate-slideInUp">
          <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user">
            <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-default mb-3 sm:mb-4">My Account</h1>
          <p className="text-base sm:text-lg md:text-xl text-muted">Manage your profile and view test history</p>
        </div>

        {/* Welcome Message for New Users */}
        {isNewUser && !error && (
          <div className="mb-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-300 dark:border-blue-700 rounded-2xl animate-slideInUp">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-2">
                  {justVerified ? '🎉 Email Verified! Welcome to Swasthyaparivaaran' : ' 👋'}
                </h3>
                <p className="text-blue-800 dark:text-blue-200 mb-3">
                  {justVerified 
                    ? 'Your email has been verified successfully! Now, complete your profile below to get started with personalized mental health assessments.'
                    : 'Complete your profile below to get personalized mental health assessments and track your progress.'}
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  <strong>Tip:</strong> Adding your date of birth, gender, and emergency contact helps us provide better support.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Success/Error Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300">
            {success}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Profile Information Card */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 sm:p-8 shadow-medium animate-slideInUp stagger-1">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
                <h2 className="text-xl sm:text-2xl font-bold text-default">Profile Information</h2>
                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors touch-manipulation w-full sm:w-auto"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors disabled:opacity-50 touch-manipulation"
                    >
                      <Save className="w-4 h-4" />
                      <span>{saving ? 'Saving...' : 'Save'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setEditing(false)
                        setError('')
                        setSuccess('')
                        fetchProfile(user.id)
                      }}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-xl transition-colors touch-manipulation"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Full Name</label>
                  {editing ? (
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                    />
                  ) : (
                    <p className="text-default font-medium">{profile?.full_name || 'Not provided'}</p>
                  )}
                </div>

                {/* Email (read-only) */}
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Email</label>
                  <div className="flex items-center gap-2 text-default">
                    <Mail className="w-4 h-4 text-muted" />
                    <p>{user?.email}</p>
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Date of Birth</label>
                    {editing ? (
                      <input
                        type="date"
                        name="date_of_birth"
                        value={formData.date_of_birth}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-default">
                        <Calendar className="w-4 h-4 text-muted" />
                        <p>{formatDate(profile?.date_of_birth)}</p>
                      </div>
                    )}
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Gender</label>
                    {editing ? (
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                      >
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer_not_to_say">Prefer not to say</option>
                      </select>
                    ) : (
                      <p className="text-default capitalize">{profile?.gender || 'Not provided'}</p>
                    )}
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Phone Number</label>
                  {editing ? (
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-default">
                      <Phone className="w-4 h-4 text-muted" />
                      <p>{profile?.phone_number || 'Not provided'}</p>
                    </div>
                  )}
                </div>

                {/* Emergency Contact */}
                <div className="border-t border-default pt-4 mt-4">
                  <h3 className="text-lg font-semibold text-default mb-4">Emergency Contact</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-muted mb-2">Contact Name</label>
                      {editing ? (
                        <input
                          type="text"
                          name="emergency_contact_name"
                          value={formData.emergency_contact_name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                          placeholder="Emergency contact name"
                        />
                      ) : (
                        <p className="text-default">{profile?.emergency_contact_name || 'Not provided'}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-muted mb-2">Contact Phone</label>
                      {editing ? (
                        <input
                          type="tel"
                          name="emergency_contact_phone"
                          value={formData.emergency_contact_phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-card border border-default text-default focus:outline-none focus:border-[var(--accent)]"
                          placeholder="Emergency contact phone"
                        />
                      ) : (
                        <div className="flex items-center gap-2 text-default">
                          <Phone className="w-4 h-4 text-muted" />
                          <p>{profile?.emergency_contact_phone || 'Not provided'}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats & Test History */}
          <div className="space-y-4 sm:space-y-6">
            {/* Quick Stats */}
            <div className="glass-card p-4 sm:p-6 shadow-medium animate-slideInUp stagger-2">
              <h3 className="text-base sm:text-lg font-semibold text-default mb-4">Account Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted">Total Tests</span>
                  <span className="text-2xl font-bold text-default">{testHistory.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted">Member Since</span>
                  <span className="text-sm text-default">
                    {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Tests */}
            <div className="glass-card p-6 shadow-medium animate-slideInUp stagger-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-default">Recent Tests</h3>
                <FileText className="w-5 h-5 text-muted" />
              </div>
              
              {testHistory.length === 0 ? (
                <p className="text-muted text-sm">No tests taken yet</p>
              ) : (
                <div className="space-y-3">
                  {testHistory.slice(0, 5).map((test) => (
                    <div key={test.id} className="border-l-4 border-[var(--accent)] pl-3 py-2">
                      <p className="text-sm font-medium text-default">{test.test_name}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(test.severity)}`}>
                          {test.severity}
                        </span>
                        <span className="text-xs text-muted">
                          {new Date(test.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full Test History */}
        {testHistory.length > 0 && (
          <div className="mt-8 glass-card p-4 sm:p-8 shadow-medium animate-slideInUp stagger-4">
            <h2 className="text-xl sm:text-2xl font-bold text-default mb-4 sm:mb-6">Complete Test History</h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-default">
                    <th className="text-left py-3 px-4 text-muted font-semibold">Test Name</th>
                    <th className="text-left py-3 px-4 text-muted font-semibold">Score</th>
                    <th className="text-left py-3 px-4 text-muted font-semibold">Severity</th>
                    <th className="text-left py-3 px-4 text-muted font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {testHistory.map((test) => (
                    <tr key={test.id} className="border-b border-default hover:bg-card transition-colors">
                      <td className="py-3 px-4 text-default">{test.test_name}</td>
                      <td className="py-3 px-4 text-default font-medium">
                        {test.score}/{test.total_possible} ({test.percentage}%)
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(test.severity)}`}>
                          {test.severity}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted text-sm">
                        {new Date(test.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  )
}

export default function AccountPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-muted">Loading...</div>
      </div>
    }>
      <AccountContent />
    </Suspense>
  )
}
