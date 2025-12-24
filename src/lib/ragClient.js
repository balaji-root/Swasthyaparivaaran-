/**
 * RAG API Client
 * Connects to Railway-deployed Python RAG API for enhanced mental health insights
 */

const RAG_API_URL = process.env.NEXT_PUBLIC_RAG_API_URL || 'https://balaji0615-swasthyaparivaaran-api.hf.space';

/**
 * Query RAG system for mental health disorder information
 * @param {string} disorder - The disorder to query (e.g., 'anxiety', 'depression')
 * @param {number} k - Number of relevant documents to retrieve (default: 5)
 * @param {boolean} synthesize - Whether to synthesize results with Gemini (default: true)
 * @param {string} concept_filter - Filter by concept (e.g., 'symptoms', 'treatment', 'causes')
 * @param {string} severity_filter - Filter by severity level (e.g., 'mild', 'moderate', 'severe')
 * @returns {Promise<Object|null>} RAG response with summary and hits, or null on error
 */
export async function queryRAG(disorder, k = 5, synthesize = true, concept_filter = null, severity_filter = null) {
  try {
    const requestBody = {
      disorder: disorder,
      k: k,
      synthesize: synthesize
    };

    // Add optional filters if provided (for new API compatibility)
    if (concept_filter) {
      requestBody.concept_filter = concept_filter;
    }
    if (severity_filter) {
      requestBody.severity_filter = severity_filter;
    }

    const response = await fetch(`${RAG_API_URL}/query_rag`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      console.error(`RAG API returned ${response.status}`);
      return null;
    }

    const data = await response.json();

    if (data.success) {
      return {
        success: true,
        disorder: data.disorder,
        summary: data.summary,
        hits: data.hits
      };
    } else {
      console.error('RAG API error:', data.error);
      return null;
    }
  } catch (error) {
    console.error('RAG API request failed:', error);
    return null;
  }
}

/**
 * Check if RAG API is healthy and accessible
 * @returns {Promise<boolean>} True if API is healthy, false otherwise
 */
export async function healthCheck() {
  try {
    const response = await fetch(`${RAG_API_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      return data.status === 'healthy';
    }
    return false;
  } catch (error) {
    console.error('RAG health check failed:', error);
    return false;
  }
}

/**
 * Map test types to disorder names for RAG queries
 */
export const testToDisorderMap = {
  'anxiety': 'generalized anxiety disorder',
  'depression': 'major depressive disorder',
  'bipolar': 'bipolar disorder',
  'ptsd': 'post-traumatic stress disorder',
  'ocd': 'obsessive-compulsive disorder',
  'adhd': 'attention deficit hyperactivity disorder'
};

/**
 * Get RAG insights for a specific test type
 * @param {string} testType - Test type key (e.g., 'anxiety', 'depression')
 * @param {number} k - Number of documents to retrieve
 * @returns {Promise<Object|null>} Enhanced insights from RAG
 */
export async function getTestInsights(testType, k = 5) {
  const disorder = testToDisorderMap[testType.toLowerCase()];
  
  if (!disorder) {
    console.warn(`Unknown test type: ${testType}`);
    return null;
  }
  
  return await queryRAG(disorder, k, true);
}

/**
 * Query RAG system with automatic severity detection
 * @param {string} disorder - The disorder to query (e.g., 'anxiety', 'depression')
 * @param {number} k - Number of relevant documents to retrieve (default: 5)
 * @param {string} concept_filter - Filter by concept (e.g., 'symptoms', 'treatment', 'causes')
 * @param {boolean} synthesize - Whether to synthesize results with Gemini (default: true)
 * @returns {Promise<Object|null>} RAG response with severity-aware summary and hits, or null on error
 */
export async function queryRAGBySeverity(disorder, k = 5, concept_filter = null, synthesize = true) {
  try {
    const requestBody = {
      disorder: disorder,
      k: k,
      synthesize: synthesize
    };

    // Add concept filter if provided
    if (concept_filter) {
      requestBody.concept_filter = concept_filter;
    }

    const response = await fetch(`${RAG_API_URL}/query_rag_by_severity`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      console.error(`RAG severity API returned ${response.status}`);
      return null;
    }

    const data = await response.json();

    if (data.success) {
      return {
        success: true,
        disorder: data.disorder,
        severity: data.severity,
        summary: data.summary,
        hits: data.hits
      };
    } else {
      console.error('RAG severity API error:', data.error);
      return null;
    }
  } catch (error) {
    console.error('RAG severity API request failed:', error);
    return null;
  }
}

/**
 * Get comprehensive insights for a disorder with concept-specific breakdown
 * @param {string} disorder - The disorder to query
 * @param {string} severity - Severity level ('low', 'moderate', 'high')
 * @param {number} k - Number of documents per concept (default: 3)
 * @returns {Promise<Object|null>} Comprehensive insights with concept breakdown
 */
export async function getComprehensiveInsights(disorder, severity, k = 3) {
  try {
    const concepts = ['symptoms', 'treatment', 'coping', 'causes'];
    
    // Fetch all concept-specific data in parallel
    const conceptPromises = concepts.map(concept => 
      queryRAG(disorder, k, true, concept, severity)
    );
    
    const [symptoms, treatment, coping, causes] = await Promise.all(conceptPromises);
    
    return {
      success: true,
      disorder,
      severity,
      concepts: {
        symptoms: symptoms?.summary || 'Symptom information not available',
        treatment: treatment?.summary || 'Treatment information not available',
        coping: coping?.summary || 'Coping strategies not available',
        causes: causes?.summary || 'Causal information not available'
      },
      metadata: {
        total_concepts: concepts.length,
        severity_filter: severity,
        concept_filters: concepts
      }
    };
  } catch (error) {
    console.error('Failed to get comprehensive insights:', error);
    return null;
  }
}

/**
 * Map test severity levels to API severity format
 * @param {string} testSeverity - Severity from test scoring
 * @returns {string} API-compatible severity level
 */
export function mapSeverityToAPI(testSeverity) {
  const severityMap = {
    'Minimal': 'low',
    'Mild': 'low',
    'Low': 'low',
    'Moderate': 'moderate',
    'Moderately Severe': 'moderate',
    'Severe': 'high',
    'High': 'high',
    'Critical': 'high'
  };
  
  return severityMap[testSeverity] || 'moderate';
}

/**
 * Get disorder-specific insights with automatic concept filtering
 * @param {string} testType - Type of test (e.g., 'anxiety', 'depression')
 * @param {string} severity - Severity level from test
 * @param {string[]} concepts - Array of concepts to fetch (default: ['symptoms', 'treatment', 'coping'])
 * @returns {Promise<Object|null>} Disorder-specific insights
 */
export async function getDisorderInsights(testType, severity, concepts = ['symptoms', 'treatment', 'coping']) {
  const disorder = testToDisorderMap[testType.toLowerCase()];
  
  if (!disorder) {
    console.warn(`Unknown test type: ${testType}`);
    return null;
  }
  
  const apiSeverity = mapSeverityToAPI(severity);
  
  try {
    // Get main overview
    const overview = await queryRAG(disorder, 5, true, null, apiSeverity);
    
    // Get concept-specific data in parallel
    const conceptPromises = concepts.map(concept => 
      queryRAG(disorder, 3, true, concept, apiSeverity)
    );
    
    const conceptResults = await Promise.all(conceptPromises);
    
    // Build concept data object
    const conceptData = {};
    concepts.forEach((concept, index) => {
      conceptData[concept] = conceptResults[index]?.summary || `${concept} information not available`;
    });
    
    return {
      success: true,
      disorder,
      severity: apiSeverity,
      overview: overview?.summary || 'Overview not available',
      concepts: conceptData,
      metadata: {
        test_type: testType,
        original_severity: severity,
        mapped_severity: apiSeverity,
        concepts_requested: concepts
      }
    };
  } catch (error) {
    console.error('Failed to get disorder insights:', error);
    return null;
  }
}
