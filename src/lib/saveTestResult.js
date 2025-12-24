import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client for server-side use
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Save test result to Supabase database
 * @param {Request} request - The HTTP request object
 * @param {Object} testData - Test result data
 * @param {string} testData.testType - Type identifier (e.g., 'anxiety', 'depression')
 * @param {string} testData.testName - Full test name
 * @param {number} testData.score - Test score
 * @param {number} testData.totalPossible - Maximum possible score
 * @param {number} testData.percentage - Score percentage
 * @param {string} testData.severity - Severity level
 * @param {Array} testData.responses - User responses
 * @param {string} testData.analysis - AI-generated analysis
 * @returns {Promise<Object>} Result object with success status
 */
export async function saveTestResult(request, testData) {
  try {
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader) {
      // No authentication - skip saving
      return { success: false, reason: 'no_auth' }
    }

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)
    
    if (authError || !user) {
      return { success: false, reason: 'auth_failed', error: authError }
    }

    const { error: insertError } = await supabase
      .from('test_results')
      .insert({
        user_id: user.id,
        test_type: testData.testType,
        test_name: testData.testName,
        score: testData.score,
        total_possible: testData.totalPossible,
        percentage: parseFloat(testData.percentage),
        severity: testData.severity,
        responses: testData.responses,
        analysis: testData.analysis
      })

    if (insertError) {
      console.error('Database insert error:', insertError)
      return { success: false, reason: 'insert_failed', error: insertError }
    }

    return { success: true, userId: user.id }
  } catch (error) {
    console.error('Save test result error:', error)
    return { success: false, reason: 'exception', error }
  }
}

/**
 * Get user profile from Supabase
 * @param {string} userId - User ID
 * @returns {Promise<Object|null>} User profile or null
 */
export async function getUserProfile(userId) {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Profile fetch error:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Get user profile error:', error)
    return null
  }
}

/**
 * Get user test history
 * @param {string} userId - User ID
 * @param {number} limit - Maximum number of results
 * @returns {Promise<Array>} Array of test results
 */
export async function getUserTestHistory(userId, limit = 10) {
  try {
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) {
      console.error('Test history fetch error:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Get test history error:', error)
    return []
  }
}
