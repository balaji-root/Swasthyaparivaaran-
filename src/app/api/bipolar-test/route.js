// /api/bipolar-test/route.js - Enhanced with Severity-Based Querying
import { saveTestResult } from '../../../lib/saveTestResult'

export async function POST(req) {
  try {
    const { responses } = await req.json()

    // Calculate MDQ score and interpret bipolar disorder
    const { disorder, severity, score } = interpretBipolarDisorder(responses)
    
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
      testType: "Bipolar Disorder Screening (MDQ)",
      disorder,
      score,
      totalPossible: 12,
      percentage: ((score / 12) * 100).toFixed(1),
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
      testType: 'bipolar',
      testName: 'Bipolar Disorder Screening (MDQ)',
      score: score,
      totalPossible: 12,
      percentage: ((score / 12) * 100).toFixed(1),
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

// Calculate MDQ score and interpret bipolar disorder
function interpretBipolarDisorder(responses) {
  // Count "Yes" responses to manic/hypomanic symptoms (questions 1-12)
  let manicSymptoms = 0
  for (let i = 0; i < 12; i++) {
    if (responses[i] && responses[i].answer === "Yes") {
      manicSymptoms++
    }
  }

  // Check if symptoms occurred during same period (question 13)
  const samePeriod = responses[12] && responses[12].answer === "Yes"

  // Check functional impairment (question 14)
  const functionalImpairment = responses[13] ? responses[13].answer : "No Problem"

  // Check family history (question 15)
  const familyHistory = responses[14] && responses[14].answer === "Yes"

  // Check previous diagnosis (question 16)
  const previousDiagnosis = responses[15] && responses[15].answer === "Yes"

  let disorder = "Bipolar Disorder"
  let severity = "low"
  let score = manicSymptoms

  // MDQ scoring criteria (max score: 13)
  // Mild: <7 symptoms with little/no impairment
  // Moderate: 7+ symptoms with clustering and moderate impairment
  // Severe: 7+ symptoms with clustering and serious impairment
  
  if (manicSymptoms < 7) {
    severity = "low"
    disorder = "Mild Bipolar Symptoms"
  } else if (manicSymptoms >= 7 && samePeriod) {
    if (functionalImpairment === "Serious Problem") {
      severity = "high"
      disorder = "Severe Bipolar Disorder"
    } else if (functionalImpairment === "Moderate Problem") {
      severity = "moderate"
      disorder = "Moderate Bipolar Disorder"
    } else {
      severity = "low"
      disorder = "Mild Bipolar Symptoms"
    }
  } else if (manicSymptoms >= 7 && !samePeriod) {
    // 7+ symptoms but no clustering
    severity = "low"
    disorder = "Mild Bipolar Symptoms"
  }

  return { disorder, severity, score: manicSymptoms }
}