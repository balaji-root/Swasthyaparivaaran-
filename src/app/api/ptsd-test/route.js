// /api/ptsd-test/route.js - Enhanced with Severity-Based Querying
import { saveTestResult } from '../../../lib/saveTestResult'

export async function POST(req) {
  try {
    const { responses } = await req.json()

    // Calculate PCL-5 score and interpret PTSD
    const { disorder, severity, score } = interpretPTSD(responses)
    
    console.log(`🎯 Detected: ${disorder} - Severity: ${severity}`)

    // 🆕 Query FastAPI RAG pipeline with severity filtering
    const fastapiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space";
    const ragResponse = await fetch(`${fastapiUrl}/query_rag`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        disorder,
        k: 5,
        synthesize: true,
        severity_filter: severity,  // 🆕 NEW: Filter by severity
        concept_filter: null        // Optional: Can specify "symptoms", "treatment", etc.
      }),
    })

    const ragData = await ragResponse.json()

    // 🆕 Get specific information by concept (parallel requests)
    const [symptomsData, treatmentData, copingData] = await Promise.all([
      fetchConceptData(disorder, severity, "symptoms"),
      fetchConceptData(disorder, severity, "treatment"),
      fetchConceptData(disorder, severity, "coping")
    ])

    const report = {
      testType: "PTSD Assessment (PCL-5)",
      disorder,
      score,
      totalPossible: 80,
      percentage: ((score / 80) * 100).toFixed(1),
      severity,
      timestamp: new Date().toISOString(),
      overview: ragData.summary,
      symptoms: symptomsData.summary || "Symptom analysis not available",
      treatment: treatmentData.summary || "Treatment information not available", 
      coping: copingData.summary || "Coping strategies not available",
      metadata: {
        total_results: ragData.total_results,
        filters_applied: {
          severity: severity,
          concepts: ["symptoms", "treatment", "coping"]
        }
      }
    }

    // Save test result to database if user is authenticated
    await saveTestResult(req, {
      testType: 'ptsd',
      testName: 'PTSD Assessment (PCL-5)',
      score: score,
      totalPossible: 80,
      percentage: ((score / 80) * 100).toFixed(1),
      severity: severity,
      responses: responses,
      analysis: ragData.summary || ''
    })

    return Response.json({ success: true, report })
  } catch (err) {
    console.error("❌ RAG query failed:", err)
    return Response.json({ 
      success: false, 
      error: err.message 
    }, { status: 500 })
  }
}

// Helper function to fetch concept-specific data
async function fetchConceptData(disorder, severity, concept) {
  try {
    const fastapiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space";
    const response = await fetch(`${fastapiUrl}/query_rag`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        disorder: `${disorder} ${concept}`,
        k: 3,
        synthesize: true,
        severity_filter: severity,
        concept_filter: concept
      }),
    })
    
    return await response.json()
  } catch (err) {
    console.error(`Failed to fetch ${concept} data:`, err)
    return { summary: "Information not available" }
  }
}

// Calculate PCL-5 score and interpret PTSD
function interpretPTSD(responses) {
  // PCL-5 uses 0-4 scoring for each of 20 questions
  const scoreMap = {
    'Not at all': 0,
    'A little bit': 1,
    'Moderately': 2,
    'Quite a bit': 3,
    'Extremely': 4
  }
  
  let totalScore = 0
  
  // Calculate total score (max 80 for 20 questions)
  responses.forEach((response, index) => {
    if (response && response.answer) {
      const score = scoreMap[response.answer] || 0
      totalScore += score
    }
  })
  
  let disorder = "Post-Traumatic Stress Disorder"
  let severity = "low"
  
  // PCL-5 scoring interpretation (max score: 80)
  // Cutoff for probable PTSD: typically 31-33
  // 0-20: Minimal symptoms
  // 21-30: Mild PTSD
  // 31-40: Moderate PTSD (probable PTSD)
  // 41+: Severe PTSD
  
  if (totalScore >= 0 && totalScore <= 20) {
    severity = "low"
    disorder = "Minimal PTSD Symptoms"
  } else if (totalScore >= 21 && totalScore <= 30) {
    severity = "low"
    disorder = "Mild PTSD Symptoms"
  } else if (totalScore >= 31 && totalScore <= 40) {
    severity = "moderate"
    disorder = "Moderate PTSD"
  } else if (totalScore >= 41) {
    severity = "high"
    disorder = "Severe PTSD"
  }
  
  return { disorder, severity, score: totalScore }
}
