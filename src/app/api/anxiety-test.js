// /pages/api/anxiety-test.js - Enhanced with Severity-Based Querying
export default async function handler(req, res) {
  try {
    const { responses } = req.body

    // Calculate GAD-7 score (0-21)
    const score = calculateGAD7Score(responses)
    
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
      disorder,
      score,
      severity,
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

    res.status(200).json({ success: true, report })
  } catch (err) {
    console.error("❌ RAG query failed:", err)
    res.status(500).json({ 
      success: false, 
      error: err.message 
    })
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

// Calculate GAD-7 score
function calculateGAD7Score(responses) {
// responses: array of values 0-3 for each question
return responses.reduce((sum, val) => sum + val, 0)
}

// 🆕 Enhanced interpretation with severity levels
function interpretDisorderWithSeverity(score) {
let disorder = "Generalized Anxiety Disorder"
let severity

if (score >= 0 && score <= 4) {
  severity = "low"
} else if (score >= 5 && score <= 9) {
  severity = "low"  // Mild anxiety
} else if (score >= 10 && score <= 14) {
  severity = "moderate"
} else if (score >= 15 && score <= 21) {
  severity = "high"
} else {
  severity = "moderate"  // fallback
}

return { disorder, severity }
}

// 🆕 Example usage for different query patterns
export async function exampleUsage() {

// Example 1: General query with severity
const fastapiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space";
const generalQuery = await fetch(`${fastapiUrl}/query_rag`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    disorder: "anxiety",
    k: 5,
    synthesize: true,
    severity_filter: "moderate"
  }),
})

// Example 2: Specific concept query
const symptomQuery = await fetch(`${fastapiUrl}/query_rag`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    disorder: "anxiety symptoms",
    k: 5,
    synthesize: true,
    concept_filter: "symptoms",
    severity_filter: "high"
  }),
})

// Example 3: Treatment recommendations based on severity
const treatmentQuery = await fetch(`${fastapiUrl}/query_rag`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    disorder: "anxiety treatment",
    k: 5,
    synthesize: true,
    concept_filter: "treatment",
    severity_filter: "moderate"
  }),
})

// Example 4: Using the dedicated severity endpoint
const severityQuery = await fetch(`${fastapiUrl}/query_rag_by_severity`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    disorder: "severe anxiety crisis",  // Auto-detects "high" severity
    k: 5,
    synthesize: true,
    concept_filter: "treatment"
  }),
})

return {
  general: await generalQuery.json(),
  symptoms: await symptomQuery.json(),
  treatment: await treatmentQuery.json(),
  autoDetected: await severityQuery.json()
}
}