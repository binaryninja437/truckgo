"""
Quick test script to verify POD Digitizer backend is working
"""

import requests
import sys

def test_backend():
    print("🧪 Testing POD Digitizer Backend...\n")
    
    # Test 1: Health Check
    print("1️⃣ Testing health endpoint...")
    try:
        response = requests.get("http://localhost:5000/api/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend is running!")
            print(f"   Response: {response.json()}\n")
        else:
            print(f"❌ Unexpected status code: {response.status_code}\n")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Make sure it's running on port 5000")
        print("   Run: python app.py\n")
        return False
    except Exception as e:
        print(f"❌ Error: {e}\n")
        return False
    
    # Test 2: Check API Key
    print("2️⃣ Checking API key...")
    import os
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if api_key:
        print(f"✅ API key found (starts with: {api_key[:10]}...)\n")
    else:
        print("⚠️  Warning: ANTHROPIC_API_KEY not set")
        print("   Set it with: export ANTHROPIC_API_KEY='your-key'\n")
    
    print("=" * 50)
    print("🎉 Backend is ready!")
    print("=" * 50)
    print("\n📍 Next steps:")
    print("   1. Open frontend/index.html in your browser")
    print("   2. Upload a POD image")
    print("   3. Click 'Analyze with AI'\n")
    
    return True

if __name__ == "__main__":
    success = test_backend()
    sys.exit(0 if success else 1)
