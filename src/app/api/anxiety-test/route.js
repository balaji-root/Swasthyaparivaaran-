import { saveTestResult } from '../../../lib/saveTestResult'

// Simple scoring function for GAD-7 style responses
function computeScore(responses) {
  const mapGAD = {
    "Not at all": 0,
    "Several days": 1,
    "More than half the days": 2,
    "Nearly every day": 3
  }
  
  let score = 0
  let validGADResponses = 0
  
  for (const r of responses) {
    const a = r.answer
    if (a in mapGAD) {
      score += mapGAD[a]
      validGADResponses++
    }
  }
  return score;
}

// Simple disorder interpretation based on score
function interpretDisorder(score) {
  // GAD-7 scoring thresholds
  if (score >= 15) return "Severe Anxiety Disorder"
  if (score >= 10) return "Moderate Anxiety Disorder"
  if (score >= 5) return "Mild Anxiety Disorder"
  return "Minimal Anxiety Symptoms"
}

function getSeverityLevel(score) {
  // Use score-based severity instead of arbitrary percentages
  if (score >= 15) return 'Severe'
  if (score >= 10) return 'Moderate'
  if (score >= 5) return 'Mild'
  return 'Minimal'
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { responses } = body;

    // Calculate anxiety score using the new scoring function
    const score = computeScore(responses);
    const disorder = interpretDisorder(score);
    const severity = getSeverityLevel(score);
    
    // Calculate additional metrics for compatibility
    const totalQuestions = 7;
    const percentage = (score / 21) * 100  // Always divide by 21 (7 questions × 3 max points)
    


    // 🆕 Enhanced RAG integration with concept and severity filtering
    const fastapiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space";
    
    // Map severity levels to API format
    const severityMap = {
      'Minimal': 'low',
      'Mild': 'low', 
      'Moderate': 'moderate',
      'Severe': 'high'
    };
    
    const apiSeverity = severityMap[severity] || 'moderate';
    
    let ragAnalysis = '';
    let ragHits = [];
    let symptomsData = '';
    let treatmentData = '';
    let copingData = '';
    
    try {
      // Main RAG query with severity filtering
      const ragResp = await fetch(`${fastapiUrl}/query_rag`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          disorder: "generalized anxiety disorder",
          k: 5,
          synthesize: true,
          severity_filter: apiSeverity,
          concept_filter: null
        })
      });
      
      if (ragResp.ok) {
        const ragData = await ragResp.json();
        ragAnalysis = ragData.summary || '';
        ragHits = ragData.hits || [];
      } else {
        console.error('RAG API error:', ragResp.status, ragResp.statusText);
        ragAnalysis = `Assessment completed. Score: ${score}/21 ${disorder}. Please consult with a healthcare professional for detailed analysis.`;
      }
      
      // 🆕 Get concept-specific information (parallel requests)
      const [symptomsResp, treatmentResp, copingResp] = await Promise.all([
        fetchConceptData("generalized anxiety disorder", apiSeverity, "symptoms"),
        fetchConceptData("generalized anxiety disorder", apiSeverity, "treatment"),
        fetchConceptData("generalized anxiety disorder", apiSeverity, "coping")
      ]);
      
      symptomsData = symptomsResp.summary || "Symptom analysis not available";
      treatmentData = treatmentResp.summary || "Treatment information not available";
      copingData = copingResp.summary || "Coping strategies not available";
      
    } catch (ragError) {
      console.error('RAG API call failed:', ragError);
      ragAnalysis = `Assessment completed. Score: ${score}/21 ${disorder}. Please consult with a healthcare professional for detailed analysis.`;
    }

    const report = {
      testType: 'Anxiety Assessment (GAD-7)',
      score: score,
      totalPossible: 21,
      percentage: percentage.toFixed(1),
      severity: severity,
      disorder: disorder,
      overview: ragAnalysis,
      symptoms: symptomsData,
      treatment: treatmentData,
      coping: copingData,
      ragHits: ragHits,
      timestamp: new Date().toISOString(),
      metadata: {
        total_results: ragHits.length,
        filters_applied: {
          severity: apiSeverity,
          concepts: ["symptoms", "treatment", "coping"]
        }
      },
      recommendations: {
        immediate: severity === 'Severe' ? 'Consider seeking professional mental health evaluation' : 'Continue monitoring symptoms',
        longTerm: 'Regular check-ins with healthcare provider',
        selfCare: 'Practice relaxation techniques, maintain regular sleep schedule'
      }
    };

    // Save test result to database if user is authenticated
    await saveTestResult(request, {
      testType: 'anxiety',
      testName: 'Anxiety Assessment (GAD-7)',
      score: score,
      totalPossible: 21,
      percentage: percentage.toFixed(1),
      severity: severity,
      responses: responses,
      analysis: ragAnalysis
    })

    return Response.json({ success: true, report });
  } catch (error) {
    console.error('Error processing anxiety test:', error);
    return Response.json({ success: false, error: 'Failed to process anxiety test' }, { status: 500 });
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
        disorder: disorder,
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
