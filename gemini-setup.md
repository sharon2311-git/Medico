# Gemini AI Chatbot Setup Guide

## 🤖 Gemini AI Integration Added

Your MEDICO chatbot now supports Google's Gemini AI for intelligent medical responses!

## 🔧 Setup Instructions

### 1. Get Gemini API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Configure API Key
Open `script.js` and replace:
```javascript
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```
With your actual API key:
```javascript
const GEMINI_API_KEY = 'your-actual-api-key-here';
```

### 3. Features Added

**Smart Medical Responses:**
- AI-powered medical guidance
- Context-aware conversations
- Professional medical advice
- Product recommendations

**Fallback System:**
- Uses Gemini AI when available
- Falls back to predefined responses if API fails
- Seamless user experience

**Enhanced UI:**
- Typing indicator with animation
- Smooth response delivery
- Professional medical context

### 4. How It Works

1. **User sends message** → Chatbot receives input
2. **Gemini AI processes** → Generates medical response
3. **Fallback if needed** → Uses local responses if API unavailable
4. **Response delivered** → User gets helpful medical guidance

### 5. API Usage

**Free Tier Limits:**
- 60 requests per minute
- 1,500 requests per day
- Perfect for testing and small applications

**Medical Context:**
The AI is prompted to act as "Dr. MEDICO Assistant" with:
- Brief, helpful medical guidance
- Safety disclaimers
- Product recommendations from your catalog
- Professional medical tone

### 6. Security Notes

- Keep your API key secure
- Don't commit API keys to version control
- Consider using environment variables in production
- Monitor API usage in Google AI Studio

### 7. Testing

1. Open your MEDICO website
2. Click "Ask Doctor" chatbot
3. Ask medical questions like:
   - "I have a headache, what should I do?"
   - "What medicine is good for fever?"
   - "I have high blood pressure"

The chatbot will now provide intelligent, contextual medical responses powered by Gemini AI!

## 🚀 Benefits

- **Intelligent Responses:** AI understands context and provides relevant advice
- **Medical Expertise:** Trained on medical knowledge
- **Product Integration:** Recommends medicines from your catalog
- **Professional Tone:** Maintains medical professionalism
- **Reliable Fallback:** Always works even if API is unavailable