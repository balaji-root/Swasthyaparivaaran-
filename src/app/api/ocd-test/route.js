// /api/ocd-test/route.js - Enhanced with Severity-Based Querying
import { saveTestResult } from '../../../lib/saveTestResult'

export async function POST(req) {
  try {
    const { responses } = await req.json()

    // Calculate OCI score and interpret OCD
    const { disorder, severity, score } = interpretOCD(responses)
    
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
      testType: "Obsessive-Compulsive Disorder Assessment (OCI-R)",
      disorder,
      score,
      totalPossible: 72,
      percentage: ((score / 72) * 100).toFixed(1),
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
      testType: 'ocd',
      testName: 'Obsessive-Compulsive Disorder Assessment (OCI-R)',
      score: score,
      totalPossible: 72,
      percentage: ((score / 72) * 100).toFixed(1),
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

// Calculate OCI score and interpret OCD
function interpretOCD(responses) {
  // Convert responses to numeric values
  const scoreMap = {
    'Not at all': 0,
    'A little': 1,
    'Moderately': 2,
    'A lot': 3,
    'Extremely': 4,
    'Yes': 1,
    'No': 0
  }
  
  let totalScore = 0
  let symptomCount = 0
  
  // Calculate total score for all questions
  responses.forEach((response, index) => {
    if (response && response.answer) {
      const score = scoreMap[response.answer] || 0
      totalScore += score
      if (score > 0) symptomCount++
    }
  })
  
  let disorder = "Obsessive-Compulsive Disorder"
  let severity = "low"
  
  // OCI-R scoring interpretation (max score: 72)
  // Cutoff for likely OCD: 21 or more
  if (totalScore >= 0 && totalScore <= 15) {
    severity = "low"
    disorder = "Mild OCD Symptoms"
  } else if (totalScore >= 16 && totalScore <= 27) {
    severity = "moderate"
    disorder = "Moderate OCD"
  } else if (totalScore >= 28) {
    severity = "high"
    disorder = "Severe OCD"
  }
  
  return { disorder, severity, score: totalScore }
}