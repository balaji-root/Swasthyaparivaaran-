import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(request) {
  try {
    const userInfo = await request.json()

    // Validate that we have the required information
    if (!userInfo.age || !userInfo.sleepHours || !userInfo.stressLevel) {
      return Response.json(
        { error: 'Missing required wellness information' },
        { status: 400 }
      )
    }

    // Initialize Google Generative AI
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

    // Create comprehensive prompt for Gemini
    const prompt = `You are an expert health and wellness consultant with deep knowledge of nutrition, exercise science, and mental health. Analyze the following user profile and provide comprehensive, personalized wellness recommendations.

USER PROFILE:
- Age Range: ${userInfo.age}
- Gender: ${userInfo.gender}
- Occupation: ${userInfo.occupation}
- Sleep Hours: ${userInfo.sleepHours}
- Sleep Quality: ${userInfo.sleepQuality}
- Exercise Frequency: ${userInfo.exerciseFrequency}
- Diet Type: ${userInfo.dietType}
- Water Intake: ${userInfo.waterIntake}
- Stress Level: ${userInfo.stressLevel}
- Work-Life Balance: ${userInfo.workLifeBalance}
- Energy Level: ${userInfo.energyLevel}
- Mood Level: ${userInfo.moodLevel}

Based on this comprehensive profile, provide detailed, actionable wellness recommendations. Return your response as a valid JSON object with these exact keys:

{
  "overallAssessment": "A comprehensive 3-4 sentence assessment of the user's current wellness state, highlighting both strengths and areas for improvement in a supportive, non-judgmental tone.",
  
  "healthScore": "A number from 1-100 representing overall wellness",
  
  "keyInsights": [
    "3-4 specific insights about their lifestyle patterns, habits, or areas that need attention"
  ],
  
  "dailyRoutine": {
    "morning": "Specific morning routine recommendation (2-3 sentences)",
    "afternoon": "Specific afternoon routine recommendation (2-3 sentences)",
    "evening": "Specific evening routine recommendation (2-3 sentences)"
  },
  
  "nutritionPlan": {
    "breakfast": ["2-3 specific meal suggestions with brief benefits"],
    "lunch": ["2-3 specific meal suggestions with brief benefits"],
    "dinner": ["2-3 specific meal suggestions with brief benefits"],
    "snacks": ["2-3 healthy snack options"],
    "hydration": "Specific water intake recommendation based on their current intake"
  },
  
  "exercisePlan": {
    "cardio": {
      "activity": "Specific cardio exercise recommendation",
      "frequency": "How often per week",
      "duration": "Duration per session",
      "benefits": "Why this is good for them"
    },
    "strength": {
      "activity": "Specific strength training recommendation",
      "frequency": "How often per week",
      "duration": "Duration per session",
      "benefits": "Why this is good for them"
    },
    "flexibility": {
      "activity": "Specific flexibility/stretching recommendation",
      "frequency": "How often per week",
      "duration": "Duration per session",
      "benefits": "Why this is good for them"
    }
  },
  
  "sleepOptimization": {
    "bedtimeRoutine": ["3-4 specific steps for better sleep"],
    "sleepEnvironment": ["2-3 recommendations for optimal sleep environment"],
    "sleepSchedule": "Recommended sleep and wake times based on their current sleep hours"
  },
  
  "stressManagement": {
    "techniques": [
      {
        "name": "Specific stress management technique",
        "howTo": "Brief explanation of how to do it",
        "whenToUse": "When to practice this"
      }
    ],
    "mindfulness": "Specific mindfulness practice recommendation"
  },
  
  "mentalWellness": {
    "practices": ["3-4 daily practices to improve mood and mental health"],
    "socialConnection": "Recommendation for social interaction and connection",
    "hobbies": "Suggested activities based on their stress and energy levels"
  },
  
  "supplements": [
    {
      "name": "Supplement name (if appropriate)",
      "benefit": "Why this might help",
      "note": "Recommendation to consult healthcare provider"
    }
  ],
  
  "shortTermGoals": [
    "3-4 achievable goals for the next 2-4 weeks"
  ],
  
  "longTermGoals": [
    "2-3 larger wellness goals for 3-6 months"
  ],
  
  "warnings": [
    "Any red flags or areas of concern that may need professional attention"
  ],
  
  "encouragement": "A personalized, motivational message (2-3 sentences) to encourage them on their wellness journey"
}

IMPORTANT:
- Be specific and actionable, not generic
- Consider their occupation type when recommending schedules
- Tailor exercise recommendations to their current fitness level
- Address their specific concerns (sleep, stress, energy, mood)
- Be encouraging and supportive
- If they have concerning patterns (very high stress, very poor sleep), mention professional help
- Make all recommendations realistic and achievable
- Consider their diet type when suggesting meals

Ensure your response is valid JSON only, no additional text.`

    // Generate content using Gemini
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    // Parse the JSON response from Gemini
    let parsedResponse
    
    // Clean the response - remove markdown code blocks if present
    let cleanedText = text.trim()
    cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '')
    
    // Extract JSON from the response
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('No valid JSON found in Gemini response:', text)
      throw new Error('Gemini did not return valid JSON. Please try again.')
    }
    
    try {
      parsedResponse = JSON.parse(jsonMatch[0])
    } catch (parseError) {
      console.error('Error parsing Gemini JSON response:', parseError)
      console.error('Raw response:', text)
      throw new Error('Failed to parse Gemini response. The AI may be experiencing issues. Please try again.')
    }

    // Validate the response structure
    if (!parsedResponse.overallAssessment || !parsedResponse.healthScore) {
      console.error('Invalid response structure:', parsedResponse)
      throw new Error('Gemini returned incomplete wellness data. Please try again.')
    }

    return Response.json(parsedResponse, { status: 200 })

  } catch (error) {
    console.error('API Error:', error)
    
    return Response.json(
      { 
        error: 'Failed to generate wellness recommendations',
        details: error.message 
      },
      { status: 500 }
    )
  }
}
