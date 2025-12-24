/**
 * RAG API Diagnostic Test Script
 * Run this to verify RAG API connectivity and diagnose issues
 */

// Test 1: Environment Variable Check
console.log("========================================");
console.log("🔍 TEST 1: Environment Variable Check");
console.log("========================================");
console.log("NEXT_PUBLIC_RAG_API_URL:", process.env.NEXT_PUBLIC_RAG_API_URL);
console.log("Default fallback:", "https://balaji0615-swasthyaparivaaran-api.hf.space");

const RAG_API_URL = process.env.NEXT_PUBLIC_RAG_API_URL || "https://balaji0615-swasthyaparivaaran-api.hf.space";
console.log("Using API URL:", RAG_API_URL);
console.log("");

// Test 2: Health Check
async function testHealthCheck() {
  console.log("========================================");
  console.log("🏥 TEST 2: RAG API Health Check");
  console.log("========================================");
  try {
    console.log(`Checking: ${RAG_API_URL}/health`);
    const response = await fetch(`${RAG_API_URL}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    console.log("Status Code:", response.status);
    console.log("Status Text:", response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log("✅ Health Check Response:", JSON.stringify(data, null, 2));
      return true;
    } else {
      const errorText = await response.text();
      console.error("❌ Health Check Failed:");
      console.error("Response:", errorText);
      return false;
    }
  } catch (error) {
    console.error("❌ Health Check Error:", error.message);
    console.error("Stack:", error.stack);
    return false;
  }
}

// Test 3: Simple RAG Query
async function testRAGQuery() {
  console.log("\n========================================");
  console.log("🔬 TEST 3: Simple RAG Query");
  console.log("========================================");
  try {
    const testPayload = {
      disorder: "Anxiety Disorder",
      k: 3,
      synthesize: true,
      severity_filter: "moderate",
      concept_filter: null
    };
    
    console.log("Request Payload:", JSON.stringify(testPayload, null, 2));
    console.log(`\nSending POST to: ${RAG_API_URL}/query_rag`);
    
    const response = await fetch(`${RAG_API_URL}/query_rag`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload)
    });
    
    console.log("Status Code:", response.status);
    console.log("Status Text:", response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log("✅ RAG Query Success!");
      console.log("Response Keys:", Object.keys(data));
      console.log("Success:", data.success);
      console.log("Disorder:", data.disorder);
      console.log("Summary Length:", data.summary?.length || 0, "characters");
      console.log("Hits Count:", data.hits?.length || 0);
      
      if (data.summary) {
        console.log("\n📄 Summary Preview (first 200 chars):");
        console.log(data.summary.substring(0, 200) + "...");
      }
      
      return true;
    } else {
      const errorText = await response.text();
      console.error("❌ RAG Query Failed:");
      console.error("Response:", errorText);
      
      try {
        const errorJson = JSON.parse(errorText);
        console.error("Error Details:", JSON.stringify(errorJson, null, 2));
      } catch (e) {
        // Not JSON, already printed as text
      }
      
      return false;
    }
  } catch (error) {
    console.error("❌ RAG Query Error:", error.message);
    console.error("Error Type:", error.name);
    console.error("Stack:", error.stack);
    return false;
  }
}

// Test 4: Network Connectivity
async function testNetworkConnectivity() {
  console.log("\n========================================");
  console.log("🌐 TEST 4: Network Connectivity");
  console.log("========================================");
  
  const urls = [
    "https://www.google.com",
    "https://balaji0615-swasthyaparivaaran-api.hf.space",
    RAG_API_URL
  ];
  
  for (const url of urls) {
    try {
      console.log(`\nTesting: ${url}`);
      const response = await fetch(url, { method: 'HEAD' });
      console.log(`✅ Reachable - Status: ${response.status}`);
    } catch (error) {
      console.log(`❌ Unreachable - Error: ${error.message}`);
    }
  }
}

// Test 5: CORS Check
async function testCORS() {
  console.log("\n========================================");
  console.log("🔐 TEST 5: CORS Configuration Check");
  console.log("========================================");
  
  try {
    const response = await fetch(`${RAG_API_URL}/health`, {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:3000',
        'Access-Control-Request-Method': 'POST'
      }
    });
    
    console.log("OPTIONS Response Status:", response.status);
    console.log("Access-Control-Allow-Origin:", response.headers.get('Access-Control-Allow-Origin'));
    console.log("Access-Control-Allow-Methods:", response.headers.get('Access-Control-Allow-Methods'));
    
    if (response.headers.get('Access-Control-Allow-Origin')) {
      console.log("✅ CORS is configured");
    } else {
      console.log("⚠️ CORS headers not found - may cause browser issues");
    }
  } catch (error) {
    console.error("❌ CORS Check Error:", error.message);
  }
}

// Run all tests
async function runAllTests() {
  console.log("\n");
  console.log("╔════════════════════════════════════════╗");
  console.log("║   RAG API DIAGNOSTIC TEST SUITE       ║");
  console.log("╔════════════════════════════════════════╗");
  console.log("");
  
  const startTime = Date.now();
  
  // Run tests sequentially
  const healthOk = await testHealthCheck();
  
  if (healthOk) {
    await testRAGQuery();
  } else {
    console.log("\n⚠️ Skipping RAG Query test because Health Check failed");
  }
  
  await testNetworkConnectivity();
  await testCORS();
  
  const endTime = Date.now();
  const duration = ((endTime - startTime) / 1000).toFixed(2);
  
  console.log("\n========================================");
  console.log("📊 TEST SUMMARY");
  console.log("========================================");
  console.log(`Total Time: ${duration}s`);
  console.log("API URL:", RAG_API_URL);
  console.log("\n🔍 Next Steps:");
  
  if (!healthOk) {
    console.log("1. ❌ Health check failed - API may be down or unreachable");
    console.log("2. Check your .env.local file has the correct URL");
    console.log("3. Verify the Hugging Face Space is running");
    console.log("4. Try accessing the URL in your browser");
  } else {
    console.log("✅ API is healthy and responding");
    console.log("✅ Check browser console for any client-side errors");
  }
  
  console.log("\n========================================");
}

// Execute tests
runAllTests().catch(err => {
  console.error("\n💥 Fatal Error:", err);
  process.exit(1);
});
