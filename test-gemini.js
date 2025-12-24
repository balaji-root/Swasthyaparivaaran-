import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Sample user responses for different tests
const sampleAnxietyResponses = [
  { question: "Feeling nervous, anxious, or on edge", answer: "Nearly every day" },
  { question: "Not being able to stop or control worrying", answer: "More than half the days" },
  { question: "Worrying too much about different things", answer: "Several days" },
  { question: "Trouble relaxing", answer: "Not at all" },
  { question: "Being so restless that it's hard to sit still", answer: "Several days" },
  { question: "Becoming easily annoyed or irritable", answer: "More than half the days" },
  { question: "Feeling afraid as if something awful might happen", answer: "Nearly every day" }
];

const sampleDepressionResponses = [
  { question: "Little interest or pleasure in doing things", answer: "Nearly every day" },
  { question: "Feeling down, depressed, or hopeless", answer: "More than half the days" },
  { question: "Trouble falling or staying asleep, or sleeping too much", answer: "Several days" },
  { question: "Feeling tired or having little energy", answer: "Nearly every day" },
  { question: "Poor appetite or overeating", answer: "Not at all" },
  { question: "Feeling bad about yourself", answer: "More than half the days" },
  { question: "Trouble concentrating on things", answer: "Several days" },
  { question: "Moving or speaking slowly", answer: "Not at all" },
  { question: "Thoughts that you would be better off dead", answer: "Not at all" }
];

async function testAnxietyAssessment() {
  console.log("=== ANXIETY ASSESSMENT TEST ===\n");
  
  // Calculate score
  let score = 0;
  let totalQuestions = 0;
  
  sampleAnxietyResponses.forEach((response) => {
    totalQuestions++;
    if (response.answer === 'Nearly every day') {
      score += 3;
    } else if (response.answer === 'More than half the days') {
      score += 2;
    } else if (response.answer === 'Several days') {
      score += 1;
    } else if (response.answer === 'Not at all') {
      score += 0;
    }
  });
  
  const percentage = (score / (totalQuestions * 3)) * 100;
  let severity = '';
  
  if (percentage >= 70) {
    severity = 'High';
  } else if (percentage >= 40) {
    severity = 'Moderate';
  } else {
    severity = 'Low';
  }
  
  console.log("User Responses:");
  sampleAnxietyResponses.forEach((response, index) => {
    console.log(`${index + 1}. ${response.question}: ${response.answer}`);
  });
  
  console.log(`\nCalculated Score: ${score}/${totalQuestions * 3} (${percentage.toFixed(1)}%)`);
  console.log(`Severity Level: ${severity}\n`);
  
  // Generate AI analysis
  try {
    const prompt = `As a mental health professional, analyze this anxiety assessment with the following details:
    
    Assessment Type: Generalized Anxiety Disorder (GAD-7) Assessment
    Score: ${score}/${totalQuestions * 3} (${percentage.toFixed(1)}%)
    Severity Level: ${severity}
    
    User Responses:
    ${sampleAnxietyResponses.map((r, i) => `${i + 1}. ${r.question}: ${r.answer}`).join('\n')}
    
    Please provide a professional medical analysis including:
    1. Clinical interpretation of the results
    2. Potential symptoms and their impact
    3. Professional recommendations for next steps
    4. When to seek professional help
    5. Self-care strategies
    6. Important disclaimers
    
    Format the response as a professional medical report suitable for sharing with healthcare providers.`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const analysis = result.response.text();
    
    console.log("=== GEMINI AI ANALYSIS ===");
    console.log(analysis);
    
  } catch (error) {
    console.error("Error generating AI analysis:", error);
  }
}

async function testDepressionAssessment() {
  console.log("\n\n=== DEPRESSION ASSESSMENT TEST ===\n");
  
  // Calculate score
  let score = 0;
  let totalQuestions = 0;
  
  sampleDepressionResponses.forEach((response) => {
    totalQuestions++;
    if (response.answer === 'Nearly every day') {
      score += 3;
    } else if (response.answer === 'More than half the days') {
      score += 2;
    } else if (response.answer === 'Several days') {
      score += 1;
    } else if (response.answer === 'Not at all') {
      score += 0;
    }
  });
  
  let severity = '';
  if (score >= 20) {
    severity = 'Severe';
  } else if (score >= 15) {
    severity = 'Moderately Severe';
  } else if (score >= 10) {
    severity = 'Moderate';
  } else if (score >= 5) {
    severity = 'Mild';
  } else {
    severity = 'Minimal';
  }
  
  console.log("User Responses:");
  sampleDepressionResponses.forEach((response, index) => {
    console.log(`${index + 1}. ${response.question}: ${response.answer}`);
  });
  
  console.log(`\nCalculated Score: ${score}/27`);
  console.log(`Severity Level: ${severity}\n`);
  
  // Generate AI analysis
  try {
    const prompt = `As a mental health professional, analyze this depression assessment with the following details:
    
    Assessment Type: Patient Health Questionnaire (PHQ-9) Depression Screening
    Score: ${score}/27
    Severity Level: ${severity}
    
    User Responses:
    ${sampleDepressionResponses.map((r, i) => `${i + 1}. ${r.question}: ${r.answer}`).join('\n')}
    
    Please provide a professional medical analysis including:
    1. Clinical interpretation of the PHQ-9 results
    2. Understanding of depression symptoms and their impact
    3. Professional recommendations for next steps
    4. When to seek professional mental health evaluation
    5. Treatment considerations and evidence-based approaches
    6. Self-care strategies and lifestyle modifications
    7. Crisis resources and emergency contacts
    8. Important disclaimers about screening vs diagnosis
    
    Format the response as a professional medical report suitable for sharing with healthcare providers.`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const analysis = result.response.text();
    
    console.log("=== GEMINI AI ANALYSIS ===");
    console.log(analysis);
    
  } catch (error) {
    console.error("Error generating AI analysis:", error);
  }
}

// Run the tests
async function runTests() {
  console.log("Testing Gemini AI Model with Sample User Responses\n");
  console.log("=" .repeat(60));
  
  await testAnxietyAssessment();
  await testDepressionAssessment();
}

runTests().catch(console.error);
