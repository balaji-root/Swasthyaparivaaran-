// /api/depression-test/route.js - Enhanced with Severity-Based Querying
import { saveTestResult } from '../../../lib/saveTestResult'

export async function POST(req) {
  try {
    const { responses } = await req.json()

    // Calculate PHQ-9 score (0-27)
    const score = calculatePHQ9Score(responses)
    
    // Interpret disorder and severity
    const { disorder, severity } = interpretDisorderWithSeverity(score)
    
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
      testType: "Depression Assessment (PHQ-9)",
      disorder,
      score,
      totalPossible: 27,
      percentage: ((score / 27) * 100).toFixed(1),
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
      testType: 'depression',
      testName: 'Depression Assessment (PHQ-9)',
      score: score,
      totalPossible: 27,
      percentage: ((score / 27) * 100).toFixed(1),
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

// Calculate PHQ-9 score
function calculatePHQ9Score(responses) {
  // Convert responses to numeric values
  const scoreMap = {
    'Not at all': 0,
    'Several days': 1,
    'More than half the days': 2,
    'Nearly every day': 3
  }
  
  // Calculate score for first 9 questions (excluding the functional impairment question)
  let score = 0
  for (let i = 0; i < 9; i++) {
    if (responses[i] && responses[i].answer) {
      score += scoreMap[responses[i].answer] || 0
    }
  }
  
  return score
}

// 🆕 Enhanced interpretation with severity levels
function interpretDisorderWithSeverity(score) {
  let disorder = "Major Depressive Disorder"
  let severity

  if (score >= 0 && score <= 4) {
    severity = "low"
  } else if (score >= 5 && score <= 9) {
    severity = "low"  // Mild depression
  } else if (score >= 10 && score <= 14) {
    severity = "moderate"
  } else if (score >= 15 && score <= 19) {
    severity = "moderate"  // Moderately severe
  } else if (score >= 20 && score <= 27) {
    severity = "high"
  } else {
    severity = "moderate"  // fallback
  }

  return { disorder, severity }
}