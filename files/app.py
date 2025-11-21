from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import base64
import json
import os
import google.generativeai as genai
from dotenv import load_dotenv
from PIL import Image
import io

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend

# Initialize Google Gemini API
genai.configure(api_key=os.environ.get("GOOGLE_API_KEY", ""))

@app.route('/api/analyze-pod', methods=['POST'])
def analyze_pod():
    """
    Endpoint to analyze POD image using Google Gemini Vision
    """
    try:
        # Get image from request
        data = request.get_json()
        image_data = data.get('image')

        if not image_data:
            return jsonify({'error': 'No image provided'}), 400

        # Remove data URL prefix if present
        if ',' in image_data:
            image_data = image_data.split(',')[1]

        # Decode base64 image
        image_bytes = base64.b64decode(image_data)
        image = Image.open(io.BytesIO(image_bytes))

        # Prepare the prompt for AI
        prompt = """
You are an AI assistant specialized in reading and extracting data from Proof of Delivery (POD) documents in the logistics industry.

Analyze this POD image and extract the following information:

1. **LR Number** (Lorry Receipt Number) - Usually a unique identifier like "LR-12345" or just numbers
2. **Delivery Date** - The date when delivery was made
3. **Customer Name** - The receiving party/company name
4. **Signature Present** - Is there a signature? (Yes/No)
5. **Stamp Present** - Is there a company stamp? (Yes/No)
6. **Damage/Shortage Notes** - Any handwritten notes about damaged goods, shortages, or issues
7. **Goods Description** - What items were delivered (if visible)
8. **Quantity** - Number of items/packages delivered (if visible)

**Important Instructions:**
- If any field is unclear or not visible, mark it as "Not visible" or "Unclear"
- For Signature/Stamp, be confident - look carefully
- Pay attention to handwritten notes in margins or bottom
- Return data in clean JSON format

Return ONLY a JSON object with this exact structure:
{
  "lr_number": "extracted value or 'Not visible'",
  "delivery_date": "extracted value or 'Not visible'",
  "customer_name": "extracted value or 'Not visible'",
  "signature_present": "Yes/No/Unclear",
  "stamp_present": "Yes/No/Unclear",
  "damage_notes": "extracted value or 'None'",
  "goods_description": "extracted value or 'Not visible'",
  "quantity": "extracted value or 'Not visible'",
  "confidence_score": "High/Medium/Low",
  "additional_observations": "any other important details"
}
"""

        # Use Gemini 2.5 Flash model (multimodal - supports images)
        model = genai.GenerativeModel('gemini-2.5-flash')

        # Generate content with image and prompt
        response = model.generate_content([prompt, image])
        response_text = response.text

        # Try to parse JSON from response
        try:
            # Sometimes AI returns markdown code blocks, so clean it
            if "```json" in response_text:
                response_text = response_text.split("```json")[1].split("```")[0].strip()
            elif "```" in response_text:
                response_text = response_text.split("```")[1].split("```")[0].strip()

            extracted_data = json.loads(response_text)
        except json.JSONDecodeError:
            # If parsing fails, return raw response
            extracted_data = {
                "raw_response": response_text,
                "error": "Could not parse structured data"
            }

        return jsonify({
            'success': True,
            'data': extracted_data
        })

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'POD Digitizer API is running with Google Gemini'})

@app.route('/')
def serve_frontend():
    """Serve the frontend HTML page"""
    return send_from_directory('.', 'index.html')

if __name__ == '__main__':
    print("POD Digitizer Backend Starting...")
    print("API running on http://localhost:5000")
    print("Using Google Gemini API")
    app.run(debug=True, port=5000)
