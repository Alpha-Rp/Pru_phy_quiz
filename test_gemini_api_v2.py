#!/usr/bin/env python3
"""
Enhanced Gemini API Test Script
Tests the Gemini 2.5 Flash API with better error handling and debugging
"""

import os
import json
import time
import requests
from typing import Dict, Any, Optional

# Load environment variables
def load_env():
    env_path = '.env'
    if os.path.exists(env_path):
        print("📁 Reading .env file...")
        try:
            with open(env_path, 'r', encoding='utf-8') as f:
                for line_num, line in enumerate(f, 1):
                    line = line.strip()
                    if line and not line.startswith('#') and '=' in line:
                        try:
                            key, value = line.split('=', 1)
                            key = key.strip()
                            value = value.strip()
                            # Skip empty keys or values
                            if key and value:
                                os.environ[key] = value
                        except Exception as e:
                            print(f"⚠️  Skipping invalid line {line_num}: {line}")
        except Exception as e:
            print(f"⚠️  Error reading .env file: {e}")
    else:
        print("📁 No .env file found")

def get_api_key() -> Optional[str]:
    """Try to get API key from various sources"""
    load_env()
    
    # Try different environment variable names
    key_names = ['VITE_GEMINI_API_KEY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY']
    
    for key_name in key_names:
        api_key = os.getenv(key_name)
        if api_key:
            print(f"✅ Found API key in {key_name}")
            return api_key
    
    print("⚠️  No API key found in environment variables or .env file")
    print(f"   Checked: {', '.join(key_names)}")
    return None

def test_simple_generation(api_key: str) -> Dict[str, Any]:
    """Test basic API functionality"""
    print("\n🔍 Testing Simple API Call...")
    
    url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
    
    payload = {
        "contents": [{
            "parts": [{"text": "Say 'Hello, I am Gemini 2.5 Flash! I am working properly.'"}]
        }],
        "generationConfig": {
            "temperature": 0.1,
            "maxOutputTokens": 100,
        }
    }
    
    try:
        print(f"📡 Model: gemini-2.5-flash")
        print(f"🌐 URL: {url}")
        print("📤 Making simple API request...")
        
        start_time = time.time()
        response = requests.post(
            f"{url}?key={api_key}",
            headers={"Content-Type": "application/json"},
            json=payload,
            timeout=30
        )
        response_time = round(time.time() - start_time, 2)
        
        print(f"⏱️  Response time: {response_time}s")
        print(f"📊 Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            if "candidates" in data and data["candidates"]:
                response_text = data["candidates"][0]["content"]["parts"][0]["text"]
                print(f"✅ API Response: {response_text}")
                return {"success": True, "response_time": response_time}
            else:
                print("❌ Invalid response format")
                print(f"📋 Response data: {data}")
                return {"success": False, "error": "Invalid response format"}
        else:
            print(f"❌ API Error: {response.status_code}")
            print(f"📋 Error: {response.text}")
            return {"success": False, "status_code": response.status_code}
            
    except Exception as e:
        print(f"💥 Error: {e}")
        return {"success": False, "error": str(e)}

def test_mcq_generation(api_key: str) -> Dict[str, Any]:
    """Test MCQ generation with enhanced debugging"""
    print("\n🧪 Testing Physics MCQ Generation...")
    
    url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
    
    prompt = """Generate 2 multiple choice questions for Physics topic: Mechanics at medium level.

Return ONLY a JSON array of questions in this exact format:
[
  {
    "id": 1,
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "explanation": "Detailed explanation here"
  }
]

Requirements:
- Questions should be medium level
- Each question must have exactly 4 options  
- The 'correct' field should be the index (0-3) of the correct answer
- Provide clear explanations
- Focus on fundamental physics concepts for Mechanics
- Return ONLY the JSON array, no other text"""

    payload = {
        "contents": [{
            "parts": [{"text": prompt}]
        }],
        "generationConfig": {
            "temperature": 0.7,
            "topP": 0.95,
            "topK": 40,
            "maxOutputTokens": 8192,  # Much higher token limit
        }
    }
    
    try:
        print("📤 Generating physics MCQ questions...")
        start_time = time.time()
        
        response = requests.post(
            f"{url}?key={api_key}",
            headers={"Content-Type": "application/json"},
            json=payload,
            timeout=60  # Longer timeout
        )
        response_time = round(time.time() - start_time, 2)
        
        print(f"⏱️  MCQ Generation time: {response_time}s")
        print(f"📊 Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            
            # Detailed debugging
            print(f"🔍 Response structure:")
            print(f"   - Has candidates: {'candidates' in data}")
            if 'candidates' in data:
                print(f"   - Candidates count: {len(data['candidates'])}")
                if data['candidates']:
                    candidate = data['candidates'][0]
                    print(f"   - Finish reason: {candidate.get('finishReason', 'N/A')}")
                    print(f"   - Safety ratings: {len(candidate.get('safetyRatings', []))}")
                    
                    if 'content' in candidate and 'parts' in candidate['content']:
                        response_text = candidate['content']['parts'][0]['text']
                        print(f"📝 Raw response length: {len(response_text)} characters")
                        print(f"📝 Response starts with: {response_text[:100]}...")
                        print(f"📝 Response ends with: ...{response_text[-100:]}")
                        
                        # Try to clean and parse the response
                        cleaned_text = response_text.strip()
                        
                        # Remove markdown formatting
                        if cleaned_text.startswith('```json'):
                            cleaned_text = cleaned_text[7:]
                        elif cleaned_text.startswith('```'):
                            cleaned_text = cleaned_text[3:]
                        
                        if cleaned_text.endswith('```'):
                            cleaned_text = cleaned_text[:-3]
                        
                        cleaned_text = cleaned_text.strip()
                        print(f"🧹 Cleaned text length: {len(cleaned_text)} characters")
                        
                        # Try parsing
                        try:
                            questions = json.loads(cleaned_text)
                            print(f"✅ Successfully parsed {len(questions)} questions!")
                            
                            # Validate questions
                            for i, q in enumerate(questions):
                                print(f"📋 Question {i+1}:")
                                print(f"   - Text: {q.get('question', 'N/A')[:80]}...")
                                print(f"   - Options: {len(q.get('options', []))}")
                                print(f"   - Correct: {q.get('correct', 'N/A')}")
                                print(f"   - Has explanation: {bool(q.get('explanation'))}")
                            
                            return {
                                "success": True,
                                "response_time": response_time,
                                "questions_count": len(questions),
                                "raw_length": len(response_text),
                                "cleaned_length": len(cleaned_text)
                            }
                            
                        except json.JSONDecodeError as e:
                            print(f"❌ JSON parsing failed: {e}")
                            print(f"📋 Error at position: {e.pos if hasattr(e, 'pos') else 'N/A'}")
                            
                            # Try to find where JSON breaks
                            if hasattr(e, 'pos') and e.pos:
                                error_context = cleaned_text[max(0, e.pos-50):e.pos+50]
                                print(f"📋 Error context: ...{error_context}...")
                            
                            # Try to extract partial JSON
                            try:
                                import re
                                # Look for JSON array pattern
                                json_pattern = r'\[\s*\{.*?\}\s*(?:,\s*\{.*?\}\s*)*\]'
                                matches = re.findall(json_pattern, cleaned_text, re.DOTALL)
                                if matches:
                                    print(f"🔍 Found {len(matches)} potential JSON arrays")
                                    for i, match in enumerate(matches[:2]):  # Try first 2 matches
                                        try:
                                            partial_questions = json.loads(match)
                                            print(f"✅ Partial success with match {i+1}: {len(partial_questions)} questions")
                                            return {
                                                "success": True,
                                                "response_time": response_time,
                                                "questions_count": len(partial_questions),
                                                "note": "Parsed from partial match"
                                            }
                                        except:
                                            continue
                            except Exception as re_error:
                                print(f"🔍 Regex extraction failed: {re_error}")
                            
                            return {
                                "success": False,
                                "error": f"JSON parsing failed: {e}",
                                "response_time": response_time,
                                "raw_length": len(response_text),
                                "cleaned_length": len(cleaned_text),
                                "finish_reason": candidate.get('finishReason', 'N/A')
                            }
                    else:
                        print("❌ No content in candidate")
                        return {"success": False, "error": "No content in response"}
                else:
                    print("❌ No candidates in response")
                    return {"success": False, "error": "No candidates"}
            else:
                print("❌ No candidates key in response")
                print(f"📋 Response keys: {list(data.keys())}")
                return {"success": False, "error": "No candidates key"}
        else:
            print(f"❌ API request failed: {response.status_code}")
            try:
                error_data = response.json()
                print(f"📋 Error details: {error_data}")
            except:
                print(f"📋 Error text: {response.text}")
            return {"success": False, "status_code": response.status_code}
            
    except Exception as e:
        print(f"💥 Unexpected error: {e}")
        import traceback
        traceback.print_exc()
        return {"success": False, "error": str(e)}

def main():
    print("🚀 Enhanced Gemini API Test Script")
    print("=" * 50)
    
    # Get API key
    api_key = get_api_key()
    if not api_key:
        print("\n🔑 Please enter your Gemini API key:")
        api_key = input("API Key: ").strip()
        
    if not api_key:
        print("❌ No API key provided. Exiting.")
        return
    
    # Mask API key for display
    masked_key = f"{api_key[:8]}...{api_key[-4:]}" if len(api_key) > 12 else "***"
    print(f"\n🔑 Using API key: {masked_key}")
    
    # Test 1: Simple API call
    simple_result = test_simple_generation(api_key)
    if simple_result["success"]:
        print("\n✅ Basic API test PASSED!")
    else:
        print("\n❌ Basic API test FAILED!")
        print("Cannot proceed with MCQ test.")
        return
    
    # Test 2: MCQ Generation
    mcq_result = test_mcq_generation(api_key)
    if mcq_result["success"]:
        print("\n✅ Physics MCQ generation test PASSED!")
    else:
        print("\n❌ Physics MCQ generation test FAILED!")
        print(f"   Error: {mcq_result.get('error', 'Unknown error')}")
    
    # Summary
    print("\n" + "=" * 50)
    print("🏁 Test completed!")
    if simple_result["success"] and mcq_result["success"]:
        print("🎉 All tests PASSED! Your Gemini API is working perfectly!")
    elif simple_result["success"]:
        print("⚠️  Basic API works, but MCQ generation has issues")
    else:
        print("❌ API connection failed")

if __name__ == "__main__":
    main()