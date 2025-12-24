#!/usr/bin/env python3
"""
Test script to verify RAG API fixes
"""
import requests
import json

def test_rag_api():
    try:
        # Test the RAG API endpoint
        url = "http://127.0.0.1:8000/query_rag"
        payload = {
            "disorder": "Anxiety Disorder",
            "synthesize": True,
            "k": 3
        }
        
        print("Testing RAG API...")
        print(f"URL: {url}")
        print(f"Payload: {json.dumps(payload, indent=2)}")
        
        response = requests.post(url, json=payload, timeout=30)
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ RAG API is working!")
            print(f"Success: {data.get('success', False)}")
            print(f"Summary length: {len(data.get('summary', ''))}")
            print(f"Number of hits: {len(data.get('hits', []))}")
            if data.get('summary'):
                print(f"Summary preview: {data['summary'][:200]}...")
        else:
            print("❌ RAG API returned error")
            print(f"Response: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to RAG API. Make sure it's running on port 8000")
    except Exception as e:
        print(f"❌ Error testing RAG API: {e}")

def test_health_endpoint():
    try:
        response = requests.get("http://127.0.0.1:8000/health", timeout=5)
        if response.status_code == 200:
            print("✅ RAG API health check passed")
            print(f"Health response: {response.json()}")
        else:
            print("❌ RAG API health check failed")
    except Exception as e:
        print(f"❌ Health check error: {e}")

if __name__ == "__main__":
    print("=== RAG API Test ===")
    test_health_endpoint()
    print("\n=== RAG Query Test ===")
    test_rag_api()
