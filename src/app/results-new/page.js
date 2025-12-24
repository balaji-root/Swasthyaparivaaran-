'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import { CheckCircle, AlertTriangle, Download, FileText } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import ProtectedRoute from '../components/ProtectedRoute'
import { supabase } from '../../lib/supabaseClient'
// Enhanced markdown formatter for clinical content
const formatClinicalMarkdown = (text) => {
  if (!text) return '';

  let cleanText = text
    .replace(/\*\*\*/g, '') // remove triple asterisks
    .replace(/\n{3,}/g, '\n\n') // remove excessive line breaks
    .trim();

  // Clean up common formatting issues
  cleanText = cleanText
    .replace(/##\s*##/g, '##') // remove double headers
    .replace(/###\s*###/g, '###') // remove double subheaders
    .replace(/\|\s*\|\s*:?-+:?\s*\|\s*:?-+:?\s*\|/g, '') // remove malformed table separators
    .replace(/^\|\s*:?-+:?\s*\|?\s*$/gm, '') // remove standalone table separators
    .replace(/\|\s*:?-+:?\s*\|/g, '|') // clean up table separators
    .replace(/\n{3,}/g, '\n\n') // remove excessive line breaks again
    .trim();

  return cleanText;
};

// ===========================
// GENERAL DISORDER SECTION
// (used for main “Anxiety Disorder” or any other disorder summary)
// ===========================
const formatGeneralDisorderSection = (content) => {
  let formatted = '';

  // Extract disorder name dynamically
  const disorderMatch = content.match(/([A-Z][a-z]+(?:\s+[A-Z][a-z]+)* Disorder)/);
  const disorderName = disorderMatch ? disorderMatch[1] : 'Mental Health Disorder';

  formatted += `# ${disorderName}\n\n`;

  let clean = content
    .replace(/\*\*([^*]+)\*\*/g, '\n\n## $1\n\n') // convert bold headings
    .replace(/\*\s+/g, '\n- ') // fix bullet lists
    .replace(/(\d+)\.\s*([A-Z][^:]*):?\s*/g, '\n\n### $1. $2\n\n') // numbered headers
    .replace(/([A-Z])\.\s*([A-Z][^:]*):?\s*/g, '\n\n#### $1. $2\n\n'); // lettered subsections

  // 🩺 Fix Key Symptoms → table formatting
  if (/Key Symptoms/i.test(clean)) {
    clean = clean.replace(/Key Symptoms\s*/i, '\n\n## Key Symptoms\n\n');
    clean = clean.replace(
      /(Cognitive[\s\S]*?Behavioral[\s\S]*?(?=\n\n|$))/i,
      (match) => formatSymptomTable(match)
    );
  }

  // Clean excessive spacing
  clean = clean.replace(/\n{3,}/g, '\n\n').trim();

  formatted += clean + '\n\n---\n\n';
  return formatted;
};

// ===========================
// SYMPTOM ANALYSIS SECTION FORMATTER
// ===========================
const formatSymptomTable = (block) => {
  // Extract each category and its symptoms
  const categories = ['Cognitive', 'Emotional', 'Somatic', 'Physical', 'Behavioral'];
  let table = '\n\n| Category | Symptoms |\n|-----------|-----------|\n';

  categories.forEach(cat => {
    const regex = new RegExp(`${cat}[^:]*:?\\s*([\\s\\S]*?)(?=(?:${categories.join('|')}|$))`, 'i');
    const match = block.match(regex);
    if (match && match[1].trim()) {
      const symptoms = match[1]
        .replace(/[-•]\s*/g, '')
        .replace(/\n+/g, ', ')
        .trim();
      if (symptoms) table += `| ${cat} | ${symptoms} |\n`;
    }
  });

  return table + '\n';
};

// ===========================
// MILD / MODERATE / SEVERE SECTIONS
// ===========================
const formatMildSection = (content) => {
  let clean = content
    .replace(/\*\*([^*]+)\*\*/g, '\n\n## $1\n\n')
    .replace(/\*\s+/g, '\n- ')
    .replace(/(\d+)\.\s*([A-Z][^:]*):?\s*/g, '\n\n### $1. $2\n\n')
    .replace(/\n{3,}/g, '\n\n');

  // fix table formatting
  clean = clean.replace(
    /\|\s*Category\s*\|\s*Symptoms[^|]*\|\s*/g,
    '\n\n| Category | Symptoms |\n|-----------|-----------|\n'
  );

  return `# Mild Presentation\n\n${clean.trim()}\n\n---\n\n`;
};

const formatModerateSection = (content) => {
  let clean = content
    .replace(/\*\*([^*]+)\*\*/g, '\n\n## $1\n\n')
    .replace(/\*\s+/g, '\n- ')
    .replace(/(\d+)\.\s*([A-Z][^:]*):?\s*/g, '\n\n### $1. $2\n\n')
    .replace(/\n{3,}/g, '\n\n');

  return `# Moderate Presentation\n\n${clean.trim()}\n\n---\n\n`;
};

const formatSevereSection = (content) => {
  let clean = content
    .replace(/\*\*([^*]+)\*\*/g, '\n\n## $1\n\n')
    .replace(/\*\s+/g, '\n- ')
    .replace(/(\d+)\.\s*([A-Z][^:]*):?\s*/g, '\n\n### $1. $2\n\n')
    .replace(/\n{3,}/g, '\n\n');

  return `# Severe Presentation\n\n${clean.trim()}\n\n---\n\n`;
};

export default function ResultsPage() {
  const router = useRouter()
  const [healthReport, setHealthReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [generatingPDF, setGeneratingPDF] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [loadingAnalysis, setLoadingAnalysis] = useState(true)
  const [error, setError] = useState(null)
  const [expandedSections, setExpandedSections] = useState({})
  const [mounted, setMounted] = useState(false)
  const [userName, setUserName] = useState('')
  const [userId, setUserId] = useState(null)

  const ragConceptCount = analysis?.ragInsights
    ? ['symptoms', 'treatment', 'coping'].filter(key => !!analysis.ragInsights[key]).length
    : 0

  const conceptGridClass = ragConceptCount === 1
    ? 'grid-cols-1'
    : ragConceptCount === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  useEffect(() => {
    const initializePage = async () => {
      setMounted(true)
      try {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user) {
          setUserId(user.id)
          // Fetch user profile for name
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('full_name')
            .eq('id', user.id)
            .single()
          
          if (profile?.full_name) {
            setUserName(profile.full_name)
          } else {
            setUserName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'User')
          }
        }

        const storedReport = localStorage.getItem('healthReport')
        if (storedReport) {
          const parsedReport = JSON.parse(storedReport)
          setHealthReport(parsedReport)
        } else {
          // If no report found, redirect to quiz
          router.push('/quiz')
          return
        }
      } catch (error) {
        console.error('Error loading health report:', error)
        router.push('/quiz')
        return
      } finally {
        setLoading(false)
      }
    }
    
    initializePage()
  }, [router])

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  // Helper function to extract recommendations from RAG treatment data
  const extractRecommendationsFromRAG = (treatmentData, severity) => {
    if (!treatmentData) return [];
    
    const recommendations = [];
    const isHighSeverity = severity === 'High' || severity === 'Severe' || severity === 'Critical';
    
    // Extract treatment recommendations from RAG data
    const treatmentText = treatmentData.toLowerCase();
    
    // Professional help recommendation (always high priority for severe cases)
    if (isHighSeverity) {
      recommendations.push({
        category: "Immediate Actions",
        title: "Professional Evaluation",
        description: "Based on your assessment results, professional mental health evaluation is strongly recommended. Consider reaching out to a licensed therapist, psychologist, or psychiatrist for comprehensive evaluation and treatment planning.",
        priority: "High"
      });
    }
    
    // Extract specific treatment modalities from RAG data
    if (treatmentText.includes('therapy') || treatmentText.includes('counseling')) {
      recommendations.push({
        category: "Professional Help",
        title: "Therapy and Counseling",
        description: treatmentData.includes('therapy') 
          ? treatmentData.substring(0, 200) + '...'
          : "Consider engaging in evidence-based therapy approaches as recommended in your personalized treatment plan.",
        priority: isHighSeverity ? "High" : "Medium"
      });
    }
    
    if (treatmentText.includes('medication') || treatmentText.includes('pharmacological')) {
      recommendations.push({
        category: "Professional Help",
        title: "Medication Consultation",
        description: "Discuss medication options with a qualified psychiatrist. Medication can be an effective component of treatment when combined with therapy.",
        priority: isHighSeverity ? "High" : "Medium"
      });
    }
    
    // Self-care from treatment data
    if (treatmentText.includes('self-care') || treatmentText.includes('lifestyle')) {
      recommendations.push({
        category: "Self-Care Strategies",
        title: "Lifestyle Modifications",
        description: "Implement lifestyle changes and self-care practices as part of your treatment plan. These can significantly support your recovery journey.",
        priority: "Medium"
      });
    }
    
    // Monitoring recommendation
    recommendations.push({
      category: "Long-term Management",
      title: "Ongoing Monitoring",
      description: "Regular mental health assessments and continued implementation of recommended strategies are essential for sustained wellbeing. Track your progress and adjust your approach as needed.",
      priority: "Medium"
    });
    
    return recommendations.length > 0 ? recommendations : [
      {
        category: "Professional Help",
        title: "Mental Health Consultation",
        description: "Schedule regular check-ins with a licensed mental health professional for ongoing support and treatment planning.",
        priority: isHighSeverity ? "High" : "Medium"
      }
    ];
  };

  // Helper function to extract coping strategies from RAG coping data
  const extractCopingStrategiesFromRAG = (copingData) => {
    if (!copingData) return [];
    
    const strategies = [];
    const copingText = copingData.toLowerCase();
    
    // Extract common coping strategies from RAG data
    if (copingText.includes('mindfulness') || copingText.includes('meditation')) {
      strategies.push({
        title: "Mindfulness and Meditation",
        description: copingData.includes('mindfulness') 
          ? copingData.substring(0, 150) + '...'
          : "Practice daily mindfulness meditation to reduce stress and improve emotional regulation.",
        effectiveness: "Research shows mindfulness can significantly reduce symptoms of anxiety and depression."
      });
    }
    
    if (copingText.includes('exercise') || copingText.includes('physical activity')) {
      strategies.push({
        title: "Regular Exercise",
        description: "Engage in moderate physical activity for at least 30 minutes most days of the week. Exercise releases endorphins and can improve mood.",
        effectiveness: "Natural mood booster and stress reducer with proven mental health benefits."
      });
    }
    
    if (copingText.includes('sleep') || copingText.includes('rest')) {
      strategies.push({
        title: "Healthy Sleep Habits",
        description: "Maintain consistent sleep schedule with 7-9 hours of quality sleep nightly. Good sleep is foundational for mental health.",
        effectiveness: "Essential for mental health and cognitive functioning."
      });
    }
    
    if (copingText.includes('breathing') || copingText.includes('relaxation')) {
      strategies.push({
        title: "Breathing and Relaxation Techniques",
        description: "Practice deep breathing exercises and progressive muscle relaxation to manage stress and anxiety in the moment.",
        effectiveness: "Can provide immediate relief from acute stress and anxiety symptoms."
      });
    }
    
    if (copingText.includes('social') || copingText.includes('support')) {
      strategies.push({
        title: "Social Support",
        description: "Maintain connections with supportive friends, family, or support groups. Social support is crucial for mental health recovery.",
        effectiveness: "Strong social connections are associated with better mental health outcomes."
      });
    }
    
    // If no specific strategies found, create generic ones from the coping data
    if (strategies.length === 0 && copingData.length > 50) {
      // Split coping data into chunks and create strategies
      const sentences = copingData.split(/[.!?]\s+/).filter(s => s.length > 30);
      sentences.slice(0, 3).forEach((sentence, index) => {
        strategies.push({
          title: `Coping Strategy ${index + 1}`,
          description: sentence.trim(),
          effectiveness: "Evidence-based approach from clinical research."
        });
      });
    }
    
    return strategies.length > 0 ? strategies : [
      {
        title: "General Coping Strategies",
        description: copingData.substring(0, 200) || "Implement the coping strategies recommended in your personalized assessment.",
        effectiveness: "Tailored to your specific needs and severity level."
      }
    ];
  };

  // Helper function to generate risk factors from RAG data
  const generateRiskFactorsFromRAG = (symptomsData, overview, severity) => {
    if (!symptomsData && !overview) {
      return severity === 'High' || severity === 'Severe' 
        ? 'High severity symptoms detected. Professional evaluation recommended.' 
        : 'Continue monitoring symptoms and maintain healthy coping strategies.';
    }
    
    const isHighSeverity = severity === 'High' || severity === 'Severe' || severity === 'Critical';
    const sourceText = (symptomsData || overview || '').toLowerCase();
    
    if (isHighSeverity) {
      return `Based on your assessment results showing ${severity.toLowerCase()} severity symptoms, professional mental health evaluation is strongly recommended. The symptoms identified in your assessment may require immediate attention and evidence-based treatment.`;
    }
    
    if (sourceText.includes('monitor') || sourceText.includes('watch')) {
      return 'Continue monitoring your symptoms closely. If symptoms persist or worsen, consider seeking professional support. Early intervention can lead to better outcomes.';
    }
    
    return 'Based on your assessment, continue monitoring symptoms and maintain healthy coping strategies. If you notice any changes or concerns, don\'t hesitate to reach out to a healthcare professional.';
  };

  // Helper function to generate next steps from RAG data
  const generateNextStepsFromRAG = (treatmentData, copingData, severity) => {
    const steps = [];
    const isHighSeverity = severity === 'High' || severity === 'Severe' || severity === 'Critical';
    
    if (isHighSeverity) {
      steps.push("1. Seek professional mental health evaluation immediately. Consider contacting a licensed therapist, psychologist, or psychiatrist.");
    } else {
      steps.push("1. Review this assessment with a healthcare provider to discuss your results and concerns.");
    }
    
    if (treatmentData) {
      steps.push("2. Implement the treatment recommendations outlined in your personalized assessment plan.");
    } else {
      steps.push("2. Consider speaking with a mental health professional about treatment options.");
    }
    
    if (copingData) {
      steps.push("3. Begin practicing the coping strategies recommended in your assessment on a regular basis.");
    } else {
      steps.push("3. Implement recommended self-care strategies and healthy lifestyle practices.");
    }
    
    steps.push("4. Monitor your symptoms regularly and seek help if they worsen or persist for more than 2 weeks.");
    
    if (isHighSeverity) {
      steps.push("5. If you experience thoughts of self-harm or are in crisis, contact emergency services (112) or Tele-Manas (14416) immediately.");
    }
    
    return steps.join(' ');
  };

  const sanitizeRAGText = (text) => {
    if (!text) return null;
    const normalized = text.trim();
    if (!normalized) return null;
    const stripped = normalized.replace(/[.!]+$/g, '').trim().toLowerCase();
    const placeholders = [
      'symptom analysis not available',
      'treatment information not available',
      'coping strategies not available',
      'information not available',
      'no relevant information found'
    ];
    return placeholders.includes(stripped) ? null : normalized;
  };

  // Comprehensive markdown cleaning function for PDF
  const cleanMarkdownForPDF = (text) => {
    if (!text) return ''
    
    return text
      // Remove markdown headers
      .replace(/#+\s*/g, '')
      // Remove bold formatting
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      // Remove italic formatting
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/_(.*?)_/g, '$1')
      // Remove links, keep text
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      // Remove markdown tables completely - replace with clean text
      .replace(/\|.*\|[\s\S]*?(?=\n\s*\n|\n\s*[^|]|$)/g, (match) => {
        // Extract table content and format as readable text
        const lines = match.split('\n').filter(line => line.trim())
        const tableData = lines.map(line => {
          // Split by | and clean up
          const cells = line.split('|')
            .map(cell => cell.trim())
            .filter(cell => cell && !cell.match(/^:?-+:?$/)) // Remove separator rows
          
          return cells.join(' - ')
        }).filter(row => row.trim())
        
        return tableData.join('\n')
      })
      // Remove table separators and alignment markers
      .replace(/^\|?\s*:?-+:?\s*\|?\s*$/gm, '')
      .replace(/\|\s*:?-+:?\s*\|/g, '')
      // Remove any remaining pipe characters
      .replace(/\|/g, '')
      // Clean up bullet points
      .replace(/^\s*[-*+]\s+/gm, '• ')
      // Clean up numbered lists
      .replace(/^\s*\d+\.\s+/gm, (match, offset, string) => {
        const prevChar = string.charAt(offset - 1)
        return prevChar === '\n' ? match : `• `
      })
      // Remove code blocks
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`(.*?)`/g, '$1')
      // Remove horizontal rules
      .replace(/^[-*_]{3,}$/gm, '')
      // Remove blockquotes
      .replace(/^>\s*/gm, '')
      // Clean up multiple line breaks
      .replace(/\n{3,}/g, '\n\n')
      // Remove leading/trailing whitespace
      .trim()
  }

  useEffect(() => {
    if (healthReport) {
      const fetchAnalysis = async () => {
        try {
          setLoadingAnalysis(true)
          
          // Determine disorder from health report
          let disorder = healthReport.disorder || healthReport.testType || 'Mental Health Assessment'
          
          // Extract disorder name from test type if needed
          if (disorder.includes('Anxiety')) {
            disorder = 'Anxiety Disorder'
          } else if (disorder.includes('Depression')) {
            disorder = 'Depression'
          } else if (disorder.includes('Bipolar')) {
            disorder = 'Bipolar Disorder'
          } else if (disorder.includes('OCD') || disorder.includes('Obsessive')) {
            disorder = 'Obsessive-Compulsive Disorder'
          }

          // 🆕 Enhanced RAG API call with concept and severity filtering
          const fastapiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space"
          
          // Map severity to API format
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
          
          const apiSeverity = severityMap[healthReport.severity] || 'moderate';
          
          // Main RAG query with severity filtering
          const response = await fetch(`${fastapiUrl}/query_rag`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
              disorder: disorder,
              synthesize: true,
              k: 5,
              severity_filter: apiSeverity,
              concept_filter: null
            }),
          })

          if (!response.ok) {
            throw new Error('Failed to fetch RAG analysis')
          }

          const ragData = await response.json()
          
          // 🆕 Get concept-specific data (parallel requests)
          let symptomsData = '';
          let treatmentData = '';
          let copingData = '';
          
          try {
            const [symptomsResp, treatmentResp, copingResp] = await Promise.all([
              fetch(`${fastapiUrl}/query_rag`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                  disorder: disorder,
                  k: 3,
                  synthesize: true,
                  severity_filter: apiSeverity,
                  concept_filter: 'symptoms'
                })
              }),
              fetch(`${fastapiUrl}/query_rag`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                  disorder: disorder,
                  k: 3,
                  synthesize: true,
                  severity_filter: apiSeverity,
                  concept_filter: 'treatment'
                })
              }),
              fetch(`${fastapiUrl}/query_rag`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                  disorder: disorder,
                  k: 3,
                  synthesize: true,
                  severity_filter: apiSeverity,
                  concept_filter: 'coping'
                })
              })
            ]);
            
            const [symptomsJson, treatmentJson, copingJson] = await Promise.all([
              symptomsResp.json(),
              treatmentResp.json(),
              copingResp.json()
            ]);
            
            symptomsData = symptomsJson?.summary || 'Symptom analysis not available';
            treatmentData = treatmentJson?.summary || 'Treatment information not available';
            copingData = copingJson?.summary || 'Coping strategies not available';
            
          } catch (conceptError) {
            console.warn('Failed to fetch concept-specific data:', conceptError);
            // Continue with fallback data
          }
          
          // 🎯 Check if we have RAG data from healthReport first, then from API fetch
          const ragOverview = healthReport.overview || (ragData && ragData.success ? ragData.summary : '');
          const finalSymptomsData = healthReport.symptoms || symptomsData || '';
          const finalTreatmentData = healthReport.treatment || treatmentData || '';
          const finalCopingData = healthReport.coping || copingData || '';
          const finalRagHits = healthReport.ragHits || (ragData?.hits || []);

          const sanitizedSymptoms = sanitizeRAGText(finalSymptomsData);
          const sanitizedTreatment = sanitizeRAGText(finalTreatmentData);
          const sanitizedCoping = sanitizeRAGText(finalCopingData);
          const availableConcepts = [];
          if (sanitizedSymptoms) availableConcepts.push('symptoms');
          if (sanitizedTreatment) availableConcepts.push('treatment');
          if (sanitizedCoping) availableConcepts.push('coping');

          // Generate RAG-driven recommendations, coping strategies, risk factors, and next steps
          const recommendations = extractRecommendationsFromRAG(finalTreatmentData, healthReport.severity);
          const copingStrategies = extractCopingStrategiesFromRAG(finalCopingData);
          const riskFactors = generateRiskFactorsFromRAG(finalSymptomsData, ragOverview, healthReport.severity);
          const nextSteps = generateNextStepsFromRAG(finalTreatmentData, finalCopingData, healthReport.severity);
          
          // Generate monitoring guidance from RAG data
          const monitoringGuidance = healthReport.severity === 'High' || healthReport.severity === 'Severe'
            ? "Given your assessment results, it's important to monitor your symptoms closely and seek professional help promptly. Reassess symptoms weekly and contact a healthcare provider if symptoms worsen or persist."
            : "Reassess symptoms weekly and seek professional help if symptoms worsen or persist for more than 2 weeks. Early intervention can lead to better outcomes.";

          // Transform to match expected analysis format - ALL SECTIONS NOW RAG-DRIVEN
          const analysis = {
            testName: healthReport.testType || 'Mental Health Assessment',
            totalScore: healthReport.score || healthReport.totalScore || 0,
            maxPossibleScore: healthReport.totalPossible || healthReport.maxPossibleScore || 27,
            percentageScore: healthReport.percentage || ((healthReport.score || 0) / (healthReport.totalPossible || 27) * 100).toFixed(1),
            severity: healthReport.severity || 'Unknown',
            clinicalAttention: healthReport.severity === 'High' || healthReport.severity === 'Severe',
            urgencyLevel: healthReport.severity === 'Severe' || healthReport.severity === 'High' ? 'High' : 
                         healthReport.severity === 'Moderate' ? 'Medium' : 'Low',
            // 🎯 RAG-DRIVEN SUMMARY
            summary: ragOverview || 
                    `Your assessment for ${disorder} has been completed with a ${healthReport.severity?.toLowerCase() || 'unknown'} severity level. ` +
                    `This assessment is designed to provide preliminary insights. For a comprehensive evaluation and personalized treatment plan, ` +
                    `please consult with a qualified mental health professional who can provide proper diagnosis and support.`,
            // 🎯 RAG-DRIVEN DETAILED ANALYSIS
            detailedAnalysis: ragOverview 
              ? `Based on evidence-based research and clinical guidelines, ${ragOverview.substring(0, 200)}...`
              : `This assessment indicates ${healthReport.severity?.toLowerCase() || 'unknown'} level symptoms related to ${disorder}. The RAG-enhanced analysis provides evidence-based insights and recommendations.`,
            // 🎯 RAG-DRIVEN SYMPTOM BREAKDOWN
            symptomBreakdown: finalSymptomsData || healthReport.analysis || 'Symptom breakdown available in detailed assessment.',
            // 🎯 Enhanced RAG insights
            symptoms: sanitizedSymptoms,
            treatment: sanitizedTreatment,
            coping: sanitizedCoping,
            ragInsights: {
              overview: ragOverview || 'Overview not available',
              symptoms: sanitizedSymptoms,
              treatment: sanitizedTreatment,
              coping: sanitizedCoping,
              metadata: {
                severity_filter: apiSeverity,
                concepts: availableConcepts,
                total_results: finalRagHits?.length || 0,
                data_source: healthReport.overview ? 'health_report' : 'api_fetch'
              }
            },
            // 🎯 RAG-DRIVEN RISK FACTORS
            riskFactors: riskFactors,
            // 🎯 RAG-DRIVEN RECOMMENDATIONS
            recommendations: recommendations,
            // 🎯 RAG-DRIVEN COPING STRATEGIES
            copingStrategies: copingStrategies,
            resources: [
              {
                type: "Crisis",
                title: "Tele-Manas Helpline",
                description: "24/7 mental health crisis support and suicide prevention services",
                contact: "14416 or 1-800 891 4416"
              },
              {
                type: "Emergency",
                title: "Emergency Services",
                description: "For immediate medical emergencies",
                contact: "112"
              },
              {
                type: "Professional",
                title: "Mental Health Professional",
                description: "Licensed therapist, psychologist, or psychiatrist for ongoing treatment",
                contact: "Contact your healthcare provider or insurance for referrals"
              }
            ],
            // 🎯 RAG-DRIVEN NEXT STEPS
            nextSteps: nextSteps,
            // 🎯 RAG-DRIVEN MONITORING GUIDANCE
            monitoringGuidance: monitoringGuidance,
            disclaimer: "This is a screening tool and not a substitute for professional medical advice. Please consult a healthcare professional for a diagnosis.",
            crisisWarning: "If you are experiencing thoughts of self-harm or are in crisis, please contact emergency services (112) or Tele-Manas (14416, 1-800 891 4416) immediately."
          }

          setAnalysis(analysis)
        } catch (err) {
          console.error('RAG API Error:', err)
          setError(`Failed to fetch enhanced analysis: ${err.message}`)
          
          // Fallback to basic analysis if RAG fails - but still use healthReport RAG data if available
          const fallbackAnalysis = {
            testName: healthReport.testType || 'Mental Health Assessment',
            totalScore: healthReport.score || 0,
            maxPossibleScore: healthReport.totalPossible || 27,
            percentageScore: healthReport.percentage || '0',
            severity: healthReport.severity || 'Unknown',
            clinicalAttention: healthReport.severity === 'High' || healthReport.severity === 'Severe',
            urgencyLevel: healthReport.severity === 'Severe' || healthReport.severity === 'High' ? 'High' : 'Low',
            summary: healthReport.overview || `Assessment completed. Score: ${healthReport.score || 0}/${healthReport.totalPossible || 27}. ${healthReport.severity || 'Unknown'} severity. Please consult with a healthcare professional for detailed analysis.`,
            detailedAnalysis: healthReport.analysis || healthReport.overview || 'Detailed analysis not available. Please consult with a healthcare professional.',
            symptomBreakdown: healthReport.symptoms || healthReport.analysis || 'Symptom breakdown not available.',
            symptoms: healthReport.symptoms || '',
            treatment: healthReport.treatment || '',
            coping: healthReport.coping || '',
            recommendations: extractRecommendationsFromRAG(healthReport.treatment || '', healthReport.severity),
            copingStrategies: extractCopingStrategiesFromRAG(healthReport.coping || ''),
            riskFactors: generateRiskFactorsFromRAG(healthReport.symptoms || '', healthReport.overview || '', healthReport.severity),
            nextSteps: generateNextStepsFromRAG(healthReport.treatment || '', healthReport.coping || '', healthReport.severity),
            disclaimer: "This is a screening tool and not a substitute for professional medical advice. Please consult a healthcare professional for a diagnosis.",
            crisisWarning: "If you are experiencing thoughts of self-harm or are in crisis, please contact emergency services (112) or Tele-Manas (14416, 1-800 891 4416) immediately."
          }
          
          setAnalysis(fallbackAnalysis)
        } finally {
          setLoadingAnalysis(false)
        }
      }

      fetchAnalysis()
    }
  }, [healthReport])

  const generatePDF = async () => {
    setGeneratingPDF(true)
    try {
      if (!analysis) {
        throw new Error('Analysis data not available')
      }

      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const margin = 20
      const contentWidth = pageWidth - (margin * 2)
      let yPosition = margin

      // Helper function to add text with automatic line wrapping
      const addText = (text, x, y, options = {}) => {
        const {
          fontSize = 12,
          fontStyle = 'normal',
          color = '#000000',
          align = 'left',
          maxWidth = contentWidth
        } = options

        pdf.setFontSize(fontSize)
        pdf.setFont('helvetica', fontStyle)
        pdf.setTextColor(color)
        
        const lines = pdf.splitTextToSize(text, maxWidth)
        pdf.text(lines, x, y)
        return y + (lines.length * fontSize * 0.4)
      }

      // Helper function to add a section header
      const addSectionHeader = (title, y) => {
        pdf.setFillColor(59, 130, 246) // Blue background
        pdf.rect(margin, y - 5, contentWidth, 12, 'F')
        pdf.setTextColor(255, 255, 255)
        pdf.setFontSize(14)
        pdf.setFont('helvetica', 'bold')
        pdf.text(title, margin + 5, y + 3)
        pdf.setTextColor(0, 0, 0)
        return y + 15
      }

      // Helper function to check if we need a new page
      const checkNewPage = (requiredSpace = 20) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          pdf.addPage()
          yPosition = margin
        }
      }

      // Header
      pdf.setFillColor(248, 250, 252) // Light gray background
      pdf.rect(0, 0, pageWidth, 40, 'F')
      
      pdf.setFontSize(20)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(30, 41, 59) // Slate-800
      pdf.text('Swasthyaparivaaran', margin, 15)
      
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'normal')
      pdf.setTextColor(71, 85, 105) // Slate-600
      pdf.text('Professional Mental Health Assessment Report', margin, 25)
      
      yPosition = 50

      // Patient Information
      yPosition = addSectionHeader('Assessment Information', yPosition)
      checkNewPage()
      
      const assessmentDate = new Date(healthReport.timestamp).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      
      if (userName) {
        yPosition = addText(`Patient Name: ${userName}`, margin, yPosition, { fontSize: 12, fontStyle: 'bold' })
      }
      yPosition = addText(`Assessment Type: ${healthReport.testType}`, margin, yPosition, { fontSize: 12 })
      yPosition = addText(`Date: ${assessmentDate}`, margin, yPosition, { fontSize: 12 })
      if (userId) {
        yPosition = addText(`Patient ID: ${userId.slice(-8)}`, margin, yPosition, { fontSize: 12 })
      }
      yPosition += 10

      // Assessment Results
      yPosition = addSectionHeader('Assessment Results', yPosition)
      checkNewPage()
      
      yPosition = addText(`Total Score: ${analysis.totalScore} out of ${analysis.maxPossibleScore}`, margin, yPosition, { fontSize: 12, fontStyle: 'bold' })
      yPosition = addText(`Percentage: ${analysis.percentageScore}%`, margin, yPosition, { fontSize: 12 })
      yPosition = addText(`Severity Level: ${analysis.severity}`, margin, yPosition, { fontSize: 12 })
      yPosition = addText(`Clinical Attention: ${analysis.clinicalAttention ? 'Recommended' : 'Not Required'}`, margin, yPosition, { fontSize: 12 })
      yPosition = addText(`Urgency Level: ${analysis.urgencyLevel}`, margin, yPosition, { fontSize: 12 })
      yPosition += 10

      // Summary
      if (analysis.summary) {
        yPosition = addSectionHeader('Assessment Summary', yPosition)
        checkNewPage(30)
        
        // Clean the markdown content for PDF
        const cleanSummary = cleanMarkdownForPDF(analysis.summary)
        
        yPosition = addText(cleanSummary, margin, yPosition, { fontSize: 11, maxWidth: contentWidth })
        yPosition += 10
      }

      // Symptom Analysis
      if (analysis.symptomBreakdown) {
        yPosition = addSectionHeader('Symptom Analysis', yPosition)
        checkNewPage(30)
        
        const cleanSymptomBreakdown = cleanMarkdownForPDF(analysis.symptomBreakdown)
        
        yPosition = addText(cleanSymptomBreakdown, margin, yPosition, { fontSize: 11, maxWidth: contentWidth })
        yPosition += 10
      }

      // Recommendations
      if (analysis.recommendations && analysis.recommendations.length > 0) {
        yPosition = addSectionHeader('Recommendations', yPosition)
        checkNewPage(40)
        
        analysis.recommendations.forEach((rec, index) => {
          checkNewPage(25)
          yPosition = addText(`${index + 1}. ${rec.title}`, margin, yPosition, { fontSize: 12, fontStyle: 'bold' })
          yPosition = addText(`   Category: ${rec.category}`, margin, yPosition, { fontSize: 10, color: '#64748b' })
          yPosition = addText(`   Priority: ${rec.priority}`, margin, yPosition, { fontSize: 10, color: '#64748b' })
          yPosition = addText(`   ${rec.description}`, margin + 10, yPosition, { fontSize: 11 })
          yPosition += 5
        })
        yPosition += 10
      }

      // Next Steps
      if (analysis.nextSteps) {
        yPosition = addSectionHeader('Next Steps', yPosition)
        checkNewPage(20)
        
        const cleanNextSteps = analysis.nextSteps
          .replace(/\d+\.\s*/g, '• ') // Convert numbered lists to bullet points
          .replace(/\n/g, '\n• ') // Add bullet points to line breaks
          .trim()
        
        yPosition = addText(cleanNextSteps, margin, yPosition, { fontSize: 11, maxWidth: contentWidth })
        yPosition += 10
      }

      // Monitoring Guidance
      if (analysis.monitoringGuidance) {
        yPosition = addSectionHeader('Monitoring & Follow-up', yPosition)
        checkNewPage(15)
        
        yPosition = addText(analysis.monitoringGuidance, margin, yPosition, { fontSize: 11, maxWidth: contentWidth })
        yPosition += 10
      }

      // Crisis Information
      if (analysis.crisisWarning) {
        yPosition = addSectionHeader('Crisis Support', yPosition)
        checkNewPage(25)
        
        pdf.setFillColor(254, 226, 226) // Light red background
        pdf.rect(margin, yPosition - 5, contentWidth, 20, 'F')
        
        yPosition = addText('If you are experiencing thoughts of self-harm or are in crisis,', margin + 5, yPosition, { fontSize: 11, fontStyle: 'bold' })
        yPosition = addText('please contact emergency services immediately:', margin + 5, yPosition, { fontSize: 11 })
        yPosition = addText('Emergency: 112', margin + 5, yPosition, { fontSize: 12, fontStyle: 'bold' })
        yPosition = addText('Suicide Prevention: Tele-Manas - 14416, 1-800 891 4416', margin + 5, yPosition, { fontSize: 12, fontStyle: 'bold' })
        yPosition += 15
      }

      // Disclaimer
      yPosition = addSectionHeader('Important Disclaimer', yPosition)
      checkNewPage(15)
      
      pdf.setFillColor(254, 252, 232) // Light yellow background
      pdf.rect(margin, yPosition - 5, contentWidth, 15, 'F')
      
      yPosition = addText(analysis.disclaimer, margin + 5, yPosition, { fontSize: 10, maxWidth: contentWidth - 10 })
      yPosition += 10

      // Footer
      const totalPages = pdf.internal.getNumberOfPages()
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i)
        pdf.setFontSize(8)
        pdf.setTextColor(100, 100, 100)
        pdf.text(`Page ${i} of ${totalPages}`, pageWidth - 30, pageHeight - 10)
        pdf.text(`Generated on ${new Date().toLocaleDateString()}`, margin, pageHeight - 10)
      }

      // Generate filename and save
      const timestamp = new Date().toISOString().split('T')[0]
      const testType = healthReport.testType || 'Mental Health Assessment'
      const fileName = `${testType.replace(/[^a-zA-Z0-9]/g, '_')}_Report_${timestamp}.pdf`
      
      pdf.save(fileName)
      
      // Show success message
      alert('PDF report generated successfully!')
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert(`Failed to generate PDF: ${error.message}. Please try again.`)
    } finally {
      setGeneratingPDF(false)
    }
  }

  if (loading || !mounted) {
    return (
      <div className="min-h-screen bg-app-gradient flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-200 border-t-blue-500"></div>
          </div>
          <p className="text-default font-medium">Loading your personalized wellness insights...</p>
        </div>
      </div>
    )
  }

  if (!healthReport) {
    return null
  }

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'severe':
      case 'high':
      case 'high risk':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'moderate':
      case 'moderately severe':
        return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'mild':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'minimal':
      case 'low':
      case 'low risk':
        return 'text-green-600 bg-green-50 border-green-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }
  const cleanMarkdown = (text) => {
    if (!text) return '';
  
    // Clean up the markdown for web display while preserving structure
    return text
      // Remove table separator lines (the problematic :--- lines)
      .replace(/^\|?\s*:?-+:?\s*\|?\s*$/gm, '')
      .replace(/\|\s*:?-+:?\s*\|/g, '|')
      // Clean up excessive line breaks
      .replace(/\n{3,}/g, '\n\n')
      // Remove horizontal rules
      .replace(/^---+\s*$/gm, '')
      // Normalize whitespace but preserve bullet points and numbered lists
      .replace(/\s{2,}/g, ' ')
      // Clean up any remaining problematic symbols
      .replace(/\*\*\*\*/g, '')
      .trim();
  };
  
  
  

  const getUrgencyColor = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'critical':
        return 'text-red-700'
      case 'high':
        return 'text-red-600'
      case 'medium':
        return 'text-orange-600'
      case 'low':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }


  const getTestIcon = (testType) => {
    switch (testType) {
      case 'Anxiety Assessment (GAD-7)':
        return (
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        )
      case 'Depression Assessment (PHQ-9)':
        return (
          <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        )
      case 'Bipolar Disorder Screening (MDQ)':
        return (
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      case 'Obsessive-Compulsive Disorder Assessment (OCI)':
        return (
          <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        )
      default:
        return (
          <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        )
    }

  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-app-gradient">
        <SiteHeader />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-24">
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="animate-slideInUp">
            <div className="w-20 h-20 gradient-accent rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-user">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-default mb-6 leading-tight">
              {userName ? `${userName}'s Wellness Insights` : 'Your Wellness Insights'}
            </h1>
            <p className="text-xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed">
              {healthReport.testType}
            </p>
            <p className="text-sm text-muted mb-8">
              Generated on {new Date(healthReport.timestamp).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            
            {/* Status Badge */}
            <div className="flex justify-center mb-12 animate-slideInUp stagger-1">
              {loadingAnalysis && (
                <div className="glass-card inline-flex items-center px-6 py-3 rounded-full shadow-user">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-[var(--accent)] border-t-transparent mr-3"></div>
                  <span className="font-medium text-default">Analyzing your results...</span>
                </div>
              )}
              
              {analysis && !loadingAnalysis && (
                <div className="inline-flex items-center px-6 py-3 gradient-accent text-white rounded-full shadow-user">
                  <CheckCircle className="w-5 h-5 mr-3" />
                  <span className="font-medium">Analysis Complete</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div id="report-content" className="max-w-6xl mx-auto px-6 pb-16">
        {(() => {
          if (analysis) {
            // Use simple markdown formatter for better structured content
            if (analysis.summary) {
              analysis.summary = formatClinicalMarkdown(analysis.summary)
            }
            
            // Handle symptom breakdown from health report
            if (healthReport.symptoms) {
              analysis.symptomBreakdown = formatClinicalMarkdown(healthReport.symptoms)
            } else if (analysis.symptomBreakdown) {
              analysis.symptomBreakdown = cleanMarkdown(analysis.symptomBreakdown)
            }
            
            analysis.detailedAnalysis = cleanMarkdown(analysis.detailedAnalysis)
            analysis.riskFactors = cleanMarkdown(analysis.riskFactors)
           }
          return null // Return null so nothing renders
          })()}

       
        

        {/* Assessment Summary - Dashboard Tiles */}
        {analysis && (
          <div className="mb-12 animate-slideInUp stagger-2">
            <h2 className="text-3xl font-bold text-default mb-8 text-center">Assessment Overview</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Score Tile */}
              <div className="glass-card p-6 shadow-medium hover:shadow-large transition-all duration-300 hover-lift">
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        className="text-slate-200"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 32}`}
                        strokeDashoffset={`${2 * Math.PI * 32 * (1 - (analysis.totalScore / analysis.maxPossibleScore))}`}
                        className="text-blue-500 transition-all duration-1000 ease-out"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-default">
                        {analysis.totalScore}/{analysis.maxPossibleScore}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-default mb-1">Total Score</h3>
                  <p className="text-sm text-muted">
                    {analysis.percentageScore}% of maximum
                  </p>
                </div>
              </div>

              {/* Severity Tile */}
              <div className="glass-card p-6 shadow-medium hover:shadow-large transition-all duration-300 hover-lift">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-gradient-to-br from-orange-100 to-amber-100">
                    <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                    analysis.severity?.toLowerCase() === 'severe' || analysis.severity?.toLowerCase() === 'high' 
                      ? 'bg-gradient-to-r from-orange-100 to-red-100 text-orange-800' 
                      : analysis.severity?.toLowerCase() === 'moderate'
                      ? 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800'
                      : 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800'
                  }`}>
                    {analysis.severity}
                  </div>
                  <h3 className="font-semibold text-default mt-3 mb-1">Severity Level</h3>
                  <p className="text-sm text-muted">Assessment result</p>
                </div>
              </div>

              {/* Clinical Attention Tile */}
              <div className="glass-card p-6 shadow-medium hover:shadow-large transition-all duration-300 hover-lift">
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    analysis.clinicalAttention 
                      ? 'bg-gradient-to-br from-blue-100 to-indigo-100' 
                      : 'bg-gradient-to-br from-emerald-100 to-green-100'
                  }`}>
                    {analysis.clinicalAttention ? (
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="font-semibold text-default mb-1">Clinical Attention</h3>
                  <p className={`text-sm font-medium ${
                    analysis.clinicalAttention ? 'text-blue-600' : 'text-emerald-600'
                  }`}>
                    {analysis.clinicalAttention ? 'Professional evaluation recommended' : 'Continue self-monitoring'}
                  </p>
                </div>
              </div>

              {/* Urgency Tile */}
              <div className="glass-card p-6 shadow-medium hover:shadow-large transition-all duration-300 hover-lift">
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    analysis.urgencyLevel?.toLowerCase() === 'high'
                      ? 'bg-gradient-to-br from-red-100 to-pink-100' 
                      : analysis.urgencyLevel?.toLowerCase() === 'medium'
                      ? 'bg-gradient-to-br from-amber-100 to-orange-100'
                      : 'bg-gradient-to-br from-emerald-100 to-teal-100'
                  }`}>
                    <svg className={`w-8 h-8 ${
                      analysis.urgencyLevel?.toLowerCase() === 'high' ? 'text-red-600' :
                      analysis.urgencyLevel?.toLowerCase() === 'medium' ? 'text-amber-600' :
                      'text-emerald-600'
                    }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-default mb-1">Urgency Level</h3>
                  <p className={`text-lg font-bold ${
                    analysis.urgencyLevel?.toLowerCase() === 'high' ? 'text-red-600' :
                    analysis.urgencyLevel?.toLowerCase() === 'medium' ? 'text-amber-600' :
                    'text-emerald-600'
                  }`}>
                    {analysis.urgencyLevel || 'Low'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Professional Analysis - Expandable Cards */}
        <div className="mb-12 animate-slideInUp stagger-3">
          <h2 className="text-3xl font-bold text-default mb-8 text-center">Detailed Analysis</h2>
          {loadingAnalysis ? (
            <div className="glass-card p-12 shadow-medium">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-10 w-10 border-2 border-blue-200 border-t-blue-500 mr-4"></div>
                <p className="text-default font-medium">Generating AI-enhanced analysis...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-3xl p-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-orange-800 mb-2">Analysis Error</p>
                  <p className="text-orange-700 text-sm">{error}</p>
                  <p className="text-orange-600 text-sm mt-2">Please try again later.</p>
                </div>
              </div>
            </div>
          ) : analysis ? (
            <div className="space-y-6">
              {/* Summary Card */}
              <div className="glass-card rounded-3xl shadow-medium overflow-hidden">
                <div className="px-8 py-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 gradient-accent rounded-2xl flex items-center justify-center shadow-user">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-default">Assessment Summary</h3>
                      <p className="text-muted text-sm">Overview of your results and key findings</p>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-slate-200 dark:border-gray-700 shadow-sm">
                    <div className="prose prose-slate dark:prose-invert max-w-none leading-relaxed text-slate-700 dark:text-slate-300">
                      <ReactMarkdown rehypePlugins={[rehypeRaw, rehypeSanitize]}>
                        {analysis.summary}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>


              {/* 🆕 Enhanced RAG Insights */}
              {analysis.ragInsights && (
                <div className="glass-card rounded-3xl shadow-medium overflow-hidden">
                  <div className="px-8 py-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 gradient-accent rounded-2xl flex items-center justify-center shadow-user">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-default">AI-Enhanced Insights</h3>
                        <p className="text-muted text-sm">Evidence-based analysis with concept-specific filtering</p>
                      </div>
                    </div>
                    
                    {analysis.ragInsights.symptoms || analysis.ragInsights.treatment || analysis.ragInsights.coping ? (
                      <div className={`grid gap-6 ${conceptGridClass}`}>
                        {/* Symptoms Card */}
                        {analysis.ragInsights.symptoms && (
                          <div className="glass-card rounded-2xl p-6 hover-lift h-full flex flex-col">
                            <div className="flex items-center mb-4">
                              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mr-3">
                                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                              </div>
                              <h4 className="font-semibold text-default">Symptoms</h4>
                            </div>
                            <div className="prose prose-invert prose-sm md:prose-base max-w-none text-slate-100/90 leading-relaxed overflow-y-auto max-h-80 pr-1 scroll-area">
                              <ReactMarkdown rehypePlugins={[rehypeRaw, rehypeSanitize]}>
                                {analysis.ragInsights.symptoms}
                              </ReactMarkdown>
                            </div>
                          </div>
                        )}

                        {/* Treatment Card */}
                        {analysis.ragInsights.treatment && (
                          <div className="glass-card rounded-2xl p-6 hover-lift h-full flex flex-col">
                            <div className="flex items-center mb-4">
                              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mr-3">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                              </div>
                              <h4 className="font-semibold text-default">Treatment</h4>
                            </div>
                            <div className="prose prose-invert prose-sm md:prose-base max-w-none text-slate-100/90 leading-relaxed overflow-y-auto max-h-80 pr-1 scroll-area">
                              <ReactMarkdown rehypePlugins={[rehypeRaw, rehypeSanitize]}>
                                {analysis.ragInsights.treatment}
                              </ReactMarkdown>
                            </div>
                          </div>
                        )}

                        {/* Coping Strategies Card */}
                        {analysis.ragInsights.coping && (
                          <div className="glass-card rounded-2xl p-6 hover-lift h-full flex flex-col">
                            <div className="flex items-center mb-4">
                              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mr-3">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                              </div>
                              <h4 className="font-semibold text-default">Coping Strategies</h4>
                            </div>
                            <div className="prose prose-invert prose-sm md:prose-base max-w-none text-slate-100/90 leading-relaxed overflow-y-auto max-h-80 pr-1 scroll-area">
                              <ReactMarkdown rehypePlugins={[rehypeRaw, rehypeSanitize]}>
                                {analysis.ragInsights.coping}
                              </ReactMarkdown>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="glass-card rounded-2xl p-6 text-center text-muted">
                        <p className="font-medium text-default mb-2">Insights coming soon</p>
                        <p className="text-sm">We couldn’t retrieve detailed symptoms, treatment, or coping guidance for this assessment. Please try again later or refresh the page.</p>
                      </div>
                    )}
                    
                    {/* Metadata */}
                    {analysis.ragInsights.metadata && (
                      <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                        <div className="flex items-center justify-between text-sm text-muted">
                          <span>Severity Filter: {analysis.ragInsights.metadata.severity_filter}</span>
                          <span>Concepts: {analysis.ragInsights.metadata.concepts.join(', ')}</span>
                          <span>Results: {analysis.ragInsights.metadata.total_results}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Risk Factors */}
              {analysis.riskFactors && (
                <div className="glass-card p-6 rounded-3xl shadow-medium">
                  <h3 className="text-xl font-semibold text-default mb-4">Risk Factors</h3>
                  <div className="bg-amber-50 dark:bg-amber-900/30 rounded-xl p-6 border border-amber-200 dark:border-amber-700">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.riskFactors}</p>
                  </div>
                </div>
              )}

              {/* Recommendations Card */}
              {analysis.recommendations && analysis.recommendations.length > 0 && (
                <div className="glass-card rounded-3xl shadow-medium overflow-hidden">
                  <div className="px-8 py-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 gradient-accent rounded-2xl flex items-center justify-center shadow-user">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-default">Personalized Recommendations</h3>
                        <p className="text-muted text-sm">Tailored guidance for your wellness journey</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {analysis.recommendations.map((rec, index) => (
                        <div key={index} className="glass-card rounded-2xl p-6 transition-all duration-300 hover-lift">
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="font-semibold text-default text-lg">{rec.title}</h4>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              rec.priority === 'High' ? 'bg-red-500/20 text-red-600 dark:text-red-400' :
                              rec.priority === 'Medium' ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400' :
                              'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                            }`}>
                              {rec.priority} Priority
                            </span>
                          </div>
                          <p className="text-muted leading-relaxed mb-3">{rec.description}</p>
                          <div className="text-xs text-muted font-medium bg-[var(--accent)]/10 rounded-full px-3 py-1 inline-block">
                            {rec.category}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Coping Strategies}
              {analysis.copingStrategies && analysis.copingStrategies.length > 0 && (
                <div className="glass-card p-6 rounded-3xl shadow-medium">
                  <h3 className="text-xl font-semibold text-default mb-4">Coping Strategies</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {analysis.copingStrategies.map((strategy, index) => (
                      <div key={index} className="glass-card rounded-xl p-6 hover-lift">
                        <h4 className="font-semibold text-default mb-3">{strategy.title}</h4>
                        <p className="text-muted text-sm leading-relaxed mb-3">{strategy.description}</p>
                        <p className="text-[var(--accent)] text-xs italic">{strategy.effectiveness}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Resources }
              {analysis.resources && analysis.resources.length > 0 && (
                <div className="glass-card p-6 rounded-3xl shadow-medium">
                  <h3 className="text-xl font-semibold text-default mb-4">Helpful Resources</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {analysis.resources.map((resource, index) => (
                      <div key={index} className="glass-card rounded-xl p-6 hover-lift">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-default">{resource.title}</h4>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            resource.type === 'Crisis' ? 'bg-red-100 text-red-800' :
                            resource.type === 'Professional' ? 'bg-blue-100 text-blue-800' :
                            resource.type === 'Educational' ? 'bg-green-100 text-green-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {resource.type}
                          </span>
                        </div>
                        <p className="text-muted text-sm leading-relaxed mb-3">{resource.description}</p>
                        <p className="text-[var(--accent)] text-xs font-medium">{resource.contact}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

              {/* Next Steps */}
              {analysis.nextSteps && (
                <div className="glass-card p-6 rounded-3xl shadow-medium">
                  <h3 className="text-xl font-semibold text-default mb-4">Next Steps</h3>
                  <div className="bg-purple-50 dark:bg-purple-900/30 rounded-xl p-6 border border-purple-200 dark:border-purple-700">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.nextSteps}</p>
                  </div>
                </div>
              )}

              {/* Monitoring Guidance */}
              {analysis.monitoringGuidance && (
                <div className="glass-card p-6 rounded-3xl shadow-medium">
                  <h3 className="text-xl font-semibold text-default mb-4">Monitoring & Follow-up</h3>
                  <div className="bg-teal-50 dark:bg-teal-900/30 rounded-xl p-6 border border-teal-200 dark:border-teal-700">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.monitoringGuidance}</p>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Crisis Warning */}
        {analysis && analysis.crisisWarning && (
          <div className="glass-card border-2 border-orange-400 dark:border-orange-600 rounded-3xl p-8 mb-8 shadow-large bg-orange-50 dark:bg-orange-900/20">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-800/50 rounded-2xl flex items-center justify-center mr-4 mt-1 shadow-user">
                <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h3 className="font-bold text-orange-800 dark:text-orange-300 mb-3 text-lg">Crisis Support Available</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">If you are experiencing thoughts of self-harm or are in crisis, please contact emergency services immediately.</p>
                <div className="space-y-3">
                  <div className="flex items-center glass-card rounded-xl p-3">
                    <span className="font-semibold text-default mr-3">Emergency:</span>
                    <span className="text-orange-600 dark:text-orange-400 font-mono text-lg">112</span>
                  </div>
                  <div className="flex items-center glass-card rounded-xl p-3">
                    <span className="font-semibold text-default mr-3">Suicide Prevention:</span>
                    <span className="text-orange-600 dark:text-orange-400 font-mono">Tele-Manas - 14416, 1-800 891 4416</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        {analysis && analysis.disclaimer && (
          <div className="glass-card border border-amber-300 dark:border-amber-600 rounded-3xl p-6 mb-8 bg-amber-50 dark:bg-amber-900/20">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-800/50 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-amber-800 dark:text-amber-300 mb-3 text-lg">Important Disclaimer</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.disclaimer}</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Tips Section */}
        {analysis && (
          <div className="glass-card rounded-3xl p-8 mb-8 shadow-medium">
            <h2 className="text-3xl font-bold text-default mb-8 text-center">Wellness Tips</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-card rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-default mb-3 text-lg">Practice Self-Care</h3>
                <p className="text-muted leading-relaxed">Take time for activities that bring you joy and relaxation.</p>
              </div>
              
              <div className="glass-card rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-default mb-3 text-lg">Maintain Routine</h3>
                <p className="text-muted leading-relaxed">Keep a consistent daily schedule for better mental well-being.</p>
              </div>
              
              <div className="glass-card rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-default mb-3 text-lg">Stay Connected</h3>
                <p className="text-muted leading-relaxed">Maintain relationships with supportive friends and family.</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16 animate-slideInUp stagger-4">
          <button
            onClick={generatePDF}
            disabled={generatingPDF || !analysis}
            className="btn-primary px-8 py-4 hover-scale disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-user"
          >
            <div className="flex items-center">
              {generatingPDF ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                  <span style={{color: 'white'}}>Generating PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-3" />
                  <span style={{color: 'white'}}>Download Report (PDF)</span>
                </>
              )}
            </div>
          </button>
          
          <Link
            href="/tests-new"
            className="btn-secondary px-8 py-4 hover-scale"
          >
            <div className="flex items-center">
              <FileText className="w-5 h-5 mr-3" />
              <span>Take Other Assessments</span>
            </div>
          </Link>
          
          <Link
            href="/"
            className="text-[var(--accent)] hover:text-[var(--accent-hover)] font-medium transition-all duration-300 px-6 py-4"
          >
            <span>← Back to Home</span>
          </Link>
        </div>
      </div>

      <SiteFooter />
    </div>
    </ProtectedRoute>
  )
}
