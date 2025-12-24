import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(request) {
  try {
    // Get the quiz answers from the request body
    const { q1, q2, q3, q4, q5 } = await request.json()

    // Validate that we have all the required answers
    if (!q1 || !q2 || !q3 || !q4 || !q5) {
      return Response.json(
        { error: 'Missing required quiz answers' },
        { status: 400 }
      )
    }

    // Initialize Google Generative AI
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

    // Create the prompt for Gemini
    const prompt = `You are a compassionate and knowledgeable health and wellness coach. Based on the following mental health assessment answers, provide personalized recommendations.

Quiz Answers:
- Overall mood: ${q1}
- Stress levels: ${q2}
- Energy levels: ${q3}
- Sleep quality: ${q4}
- Joy activities: ${q5}

Please analyze these answers and provide a comprehensive wellness recommendation. Return your response as a valid JSON object with exactly these three keys:

1. "mentalHealthSummary": A short, encouraging paragraph (2-3 sentences) summarizing the user's potential mental state and offering positive reinforcement.

2. "foodSuggestions": An array of exactly 3 specific food items or meals with brief explanations of their benefits for the user's situation.

3. "exerciseSuggestions": An array of exactly 2 simple exercises or activities with brief explanations of why they would be beneficial.

Example format:
{
  "mentalHealthSummary": "Based on your responses, you seem to be experiencing some challenges with stress and energy levels. However, your awareness of these areas is the first step toward positive change. Remember, it's completely normal to have ups and downs, and you're taking a great step by seeking support.",
  "foodSuggestions": [
    {
      "item": "Oatmeal with berries and nuts",
      "benefit": "Provides sustained energy and contains mood-boosting nutrients like omega-3s and antioxidants."
    },
    {
      "item": "Dark chocolate (70% cocoa)",
      "benefit": "Contains compounds that can help reduce stress hormones and boost serotonin levels."
    },
    {
      "item": "Green leafy vegetables",
      "benefit": "Rich in folate and magnesium, which support brain function and help regulate mood."
    }
  ],
  "exerciseSuggestions": [
    {
      "activity": "15-minute morning walk",
      "benefit": "Gentle cardiovascular exercise that boosts endorphins and helps regulate your circadian rhythm for better sleep."
    },
    {
      "activity": "Gentle stretching or yoga",
      "benefit": "Reduces muscle tension, promotes relaxation, and helps manage stress through mindful movement."
    }
  ]
}

Please ensure your response is valid JSON and focuses on being supportive, practical, and encouraging.`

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
    if (!parsedResponse.mentalHealthSummary || !parsedResponse.foodSuggestions || !parsedResponse.exerciseSuggestions) {
      console.error('Invalid response structure:', parsedResponse)
      throw new Error('Gemini returned incomplete recommendations. Please try again.')
    }

    return Response.json(parsedResponse, { status: 200 })

  } catch (error) {
    console.error('API Error:', error)
    
    return Response.json(
      { 
        error: 'Failed to generate recommendations',
        details: error.message 
      },
      { status: 500 }
    )
  }
}
