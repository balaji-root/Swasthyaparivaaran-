// /api/adhd-test/route.js - Enhanced with Severity-Based Querying
import { saveTestResult } from '../../../lib/saveTestResult'

export async function POST(req) {
  try {
    const { responses } = await req.json()

    // Calculate ASRS score and interpret ADHD
    const { disorder, severity, score } = interpretADHD(responses)
    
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
      testType: "ADHD Assessment (ASRS v1.1)",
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
      testType: 'adhd',
      testName: 'ADHD Assessment (ASRS v1.1)',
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

// Calculate ASRS score and interpret ADHD
function interpretADHD(responses) {
  // Convert responses to numeric values
  const scoreMap = {
    'Never': 0,
    'Rarely': 1,
    'Sometimes': 2,
    'Often': 3,
    'Very Often': 4
  }
  
  let totalScore = 0
  let partAScore = 0 // Part A: first 6 questions (screening)
  
  // Calculate total score and Part A score
  responses.forEach((response, index) => {
    if (response && response.answer) {
      const score = scoreMap[response.answer] || 0
      totalScore += score
      
      // Part A consists of first 6 questions
      if (index < 6) {
        partAScore += score
      }
    }
  })
  
  let disorder = "Attention Deficit Hyperactivity Disorder"
  let severity = "low"
  
  // ASRS v1.1 scoring interpretation based on Part A (max 24)
  // Part A is the primary screening tool
  if (partAScore >= 0 && partAScore <= 13) {
    severity = "low"
    disorder = "Mild ADHD Symptoms"
  } else if (partAScore >= 14 && partAScore <= 17) {
    severity = "moderate"
    disorder = "Moderate ADHD"
  } else if (partAScore >= 18 && partAScore <= 24) {
    severity = "high"
    disorder = "Severe ADHD"
  }
  
  return { disorder, severity, score: totalScore }
}
