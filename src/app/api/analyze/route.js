
import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Load environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const prompt_template = `
You are a mental health AI assistant. Your task is to analyze the results of a mental health screening test and provide a comprehensive, structured, user-friendly analysis.

**Input:**
The following JSON object contains the results of the test:
\`\`\`json
{results_data}
\`\`\`

**Instructions:**
Based on the provided test results and official scoring criteria from https://screening.mhanational.org/about-our-mental-health-tests/, generate a detailed JSON object with the following structure. Do not include any text outside of the JSON object.

\`\`\`json
{
  "testName": "Name of the test (e.g., Depression Assessment (PHQ-9))",
  "totalScore": "The user's total score",
  "maxPossibleScore": "The maximum possible score for this test",
  "percentageScore": "The percentage score (totalScore/maxPossibleScore * 100)",
  "severity": "The severity category (e.g., Minimal, Mild, Moderate, Moderately Severe, Severe)",
  "clinicalAttention": "A boolean indicating if clinical attention is recommended",
  "urgencyLevel": "The urgency level (Low, Medium, High, Critical) based on severity",
  "summary": "A comprehensive summary (4-5 sentences) explaining the results, what they mean for the user, and the clinical significance.",
  "detailedAnalysis": "A detailed analysis of the score range, what it indicates clinically, and potential implications for daily functioning.",
  "symptomBreakdown": "Analysis of individual symptoms or question responses if available in the data",
  "riskFactors": "Any potential risk factors or concerning patterns identified in the results",
  "recommendations": [
    {
      "category": "Immediate Actions",
      "title": "Recommendation title",
      "description": "Detailed description of the recommendation with specific actionable steps",
      "priority": "High/Medium/Low"
    },
    {
      "category": "Professional Help",
      "title": "Recommendation title", 
      "description": "Detailed description of the recommendation with specific actionable steps",
      "priority": "High/Medium/Low"
    },
    {
      "category": "Self-Care Strategies",
      "title": "Recommendation title",
      "description": "Detailed description of the recommendation with specific actionable steps",
      "priority": "High/Medium/Low"
    },
    {
      "category": "Long-term Management",
      "title": "Recommendation title",
      "description": "Detailed description of the recommendation with specific actionable steps",
      "priority": "High/Medium/Low"
    }
  ],
  "copingStrategies": [
    {
      "title": "Strategy name",
      "description": "How to implement this strategy",
      "effectiveness": "Why this strategy is helpful for this condition"
    }
  ],
  "resources": [
    {
      "type": "Crisis/Professional/Educational/Support",
      "title": "Resource name",
      "description": "What this resource provides",
      "contact": "How to access this resource"
    }
  ],
  "nextSteps": "A clear, step-by-step action plan for the user to follow",
  "monitoringGuidance": "How often to reassess and what changes to watch for",
  "disclaimer": "This is a screening tool and not a substitute for professional medical advice. Please consult a healthcare professional for a diagnosis.",
  "crisisWarning": "If you are experiencing thoughts of self-harm or are in crisis, please contact emergency services (911) or the National Suicide Prevention Lifeline (988) immediately."
}
\`\`\`
`;

export async function POST(req) {
  try {
    const { results_data } = await req.json();

    if (!results_data) {
      return NextResponse.json({ error: 'results_data is required' }, { status: 400 });
    }

    const prompt = prompt_template.replace('{results_data}', JSON.stringify(results_data, null, 2));

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Clean the response - remove markdown code blocks
    let cleanedText = text.trim();
    cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    
    // Extract JSON from the response
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('No valid JSON found in Gemini response:', text);
      throw new Error('Gemini did not return valid JSON for test analysis.');
    }
    
    let analysis;
    try {
      analysis = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('Error parsing Gemini JSON response:', parseError);
      console.error('Raw response:', text);
      throw new Error('Failed to parse Gemini analysis response.');
    }
    
    // Validate response structure
    if (!analysis.testName || !analysis.totalScore || !analysis.severity) {
      console.error('Invalid analysis structure:', analysis);
      throw new Error('Gemini returned incomplete test analysis.');
    }

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Error generating AI analysis:", error);
    return NextResponse.json({ 
      error: 'Failed to generate AI analysis',
      details: error.message 
    }, { status: 500 });
  }
}
