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

// Fallback analysis function for anxiety
function generateAnxietyFallbackAnalysis(severity, score, totalQuestions, percentage) {
  let analysis = `# Professional Anxiety Assessment Report

## Assessment Summary
- **Test Type**: Generalized Anxiety Disorder (GAD-7) Assessment
- **Total Score**: ${score}/${totalQuestions * 3}
- **Percentage**: ${percentage.toFixed(1)}%
- **Severity Level**: ${severity}

## Clinical Interpretation

Your assessment results indicate a ${severity.toLowerCase()} level of anxiety symptoms. `;

  if (severity === 'High') {
    analysis += `This suggests you may be experiencing significant anxiety symptoms that could benefit from professional evaluation. The symptoms you're reporting are consistent with moderate to severe anxiety and may be impacting your daily functioning.

## Recommendations

**Immediate Actions:**
- Consider scheduling an appointment with a mental health professional
- If symptoms are severe, contact your primary care physician
- Practice deep breathing exercises and grounding techniques

**Long-term Strategies:**
- Regular therapy sessions with a licensed mental health professional
- Consider cognitive-behavioral therapy (CBT) for anxiety
- Develop a consistent sleep schedule and stress management routine

**Self-Care Strategies:**
- Practice mindfulness meditation for 10-15 minutes daily
- Engage in regular physical exercise
- Limit caffeine and alcohol intake
- Maintain a regular sleep schedule of 7-9 hours per night`;
  } else if (severity === 'Moderate') {
    analysis += `This indicates you're experiencing some anxiety symptoms that may be affecting your well-being. While not severe, these symptoms could benefit from attention and management strategies.

## Recommendations

**Immediate Actions:**
- Monitor your symptoms over the next few weeks
- Consider speaking with a healthcare provider about your concerns
- Practice stress-reduction techniques

**Long-term Strategies:**
- Regular check-ins with a healthcare provider
- Consider therapy if symptoms persist or worsen
- Develop healthy coping mechanisms

**Self-Care Strategies:**
- Practice relaxation techniques like deep breathing
- Maintain regular physical activity
- Ensure adequate sleep and nutrition
- Consider mindfulness or meditation practices`;
  } else {
    analysis += `This suggests you're currently experiencing minimal anxiety symptoms. Your responses indicate good mental health in this area.

## Recommendations

**Immediate Actions:**
- Continue monitoring your mental health regularly
- Maintain current healthy habits and routines

**Long-term Strategies:**
- Regular mental health check-ins
- Continue practicing stress management techniques
- Stay connected with supportive relationships

**Self-Care Strategies:**
- Maintain regular exercise and healthy sleep patterns
- Practice mindfulness or meditation
- Continue engaging in activities you enjoy
- Stay connected with friends and family`;
  }

  analysis += `

## Important Disclaimers

This assessment is for informational purposes only and should not be considered a medical diagnosis. The results are based on self-reported symptoms and require professional clinical evaluation for accurate diagnosis. Always consult with qualified healthcare professionals for personalized medical advice and treatment recommendations.

If you're experiencing severe symptoms or thoughts of self-harm, please contact:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency Services: 911

## Next Steps

1. Review these results with a healthcare provider
2. Consider scheduling a professional mental health evaluation
3. Implement the recommended self-care strategies
4. Monitor your symptoms and seek help if they worsen

*Report generated on ${new Date().toLocaleDateString()}*`;

  return analysis;
}

// Fallback analysis function for depression
function generateDepressionFallbackAnalysis(severity, score) {
  let analysis = `# Professional Depression Assessment Report

## Assessment Summary
- **Test Type**: Patient Health Questionnaire (PHQ-9) Depression Screening
- **Total Score**: ${score}/27
- **Severity Level**: ${severity}

## Clinical Interpretation

Your assessment results indicate a ${severity.toLowerCase()} level of depression symptoms. `;

  if (severity === 'Severe') {
    analysis += `This suggests you may be experiencing significant depression symptoms that require immediate professional attention. The symptoms you're reporting are consistent with severe depression and may be significantly impacting your daily functioning.

## Recommendations

**Immediate Actions:**
- Contact a mental health professional immediately
- If experiencing thoughts of self-harm, call 988 or go to the nearest emergency room
- Contact your primary care physician for urgent evaluation
- Consider reaching out to a crisis helpline

**Long-term Strategies:**
- Regular therapy sessions with a licensed mental health professional
- Consider medication management with a psychiatrist
- Develop a comprehensive treatment plan
- Establish a support network

**Self-Care Strategies:**
- Practice mindfulness and meditation
- Maintain regular physical activity (even light walking)
- Ensure adequate sleep (7-9 hours per night)
- Stay connected with supportive friends and family
- Avoid alcohol and recreational drugs`;
  } else if (severity === 'Moderately Severe') {
    analysis += `This indicates you're experiencing significant depression symptoms that warrant professional evaluation. The symptoms you're reporting are consistent with moderate to severe depression.

## Recommendations

**Immediate Actions:**
- Schedule an appointment with a mental health professional
- Contact your primary care physician
- If experiencing thoughts of self-harm, seek immediate help

**Long-term Strategies:**
- Regular therapy sessions with a licensed mental health professional
- Consider medication management if recommended
- Develop a structured treatment plan

**Self-Care Strategies:**
- Practice mindfulness and relaxation techniques
- Maintain regular physical activity
- Ensure adequate sleep and nutrition
- Stay connected with supportive relationships`;
  } else if (severity === 'Moderate') {
    analysis += `This indicates you're experiencing moderate depression symptoms that may be affecting your well-being. These symptoms could benefit from professional attention and management strategies.

## Recommendations

**Immediate Actions:**
- Consider speaking with a mental health professional
- Contact your primary care physician
- Monitor your symptoms over the next few weeks

**Long-term Strategies:**
- Regular check-ins with a healthcare provider
- Consider therapy if symptoms persist or worsen
- Develop healthy coping mechanisms

**Self-Care Strategies:**
- Practice relaxation techniques like deep breathing
- Maintain regular physical activity
- Ensure adequate sleep and nutrition
- Consider mindfulness or meditation practices`;
  } else if (severity === 'Mild') {
    analysis += `This suggests you're experiencing mild depression symptoms. While not severe, these symptoms could benefit from attention and management strategies.

## Recommendations

**Immediate Actions:**
- Monitor your symptoms over the next few weeks
- Consider speaking with a healthcare provider if concerned
- Practice stress-reduction techniques

**Long-term Strategies:**
- Regular mental health check-ins
- Consider therapy if symptoms worsen
- Develop healthy coping mechanisms

**Self-Care Strategies:**
- Practice relaxation techniques
- Maintain regular physical activity
- Ensure adequate sleep and nutrition
- Consider mindfulness practices`;
  } else {
    analysis += `This suggests you're currently experiencing minimal depression symptoms. Your responses indicate good mental health in this area.

## Recommendations

**Immediate Actions:**
- Continue monitoring your mental health regularly
- Maintain current healthy habits and routines

**Long-term Strategies:**
- Regular mental health check-ins
- Continue practicing stress management techniques
- Stay connected with supportive relationships

**Self-Care Strategies:**
- Maintain regular exercise and healthy sleep patterns
- Practice mindfulness or meditation
- Continue engaging in activities you enjoy
- Stay connected with friends and family`;
  }

  analysis += `

## Important Disclaimers

This assessment is for informational purposes only and should not be considered a medical diagnosis. The results are based on self-reported symptoms and require professional clinical evaluation for accurate diagnosis. Always consult with qualified healthcare professionals for personalized medical advice and treatment recommendations.

If you're experiencing severe symptoms or thoughts of self-harm, please contact:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency Services: 911

## Next Steps

1. Review these results with a healthcare provider
2. Consider scheduling a professional mental health evaluation
3. Implement the recommended self-care strategies
4. Monitor your symptoms and seek help if they worsen

*Report generated on ${new Date().toLocaleDateString()}*`;

  return analysis;
}

function testAnxietyAssessment() {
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
  
  // Generate fallback analysis
  const analysis = generateAnxietyFallbackAnalysis(severity, score, totalQuestions, percentage);
  
  console.log("=== GENERATED ANALYSIS ===");
  console.log(analysis);
}

function testDepressionAssessment() {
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
  
  // Generate fallback analysis
  const analysis = generateDepressionFallbackAnalysis(severity, score);
  
  console.log("=== GENERATED ANALYSIS ===");
  console.log(analysis);
}

// Run the tests
function runTests() {
  console.log("Testing Assessment System with Sample User Responses\n");
  console.log("=" .repeat(60));
  
  testAnxietyAssessment();
  testDepressionAssessment();
}

runTests();
