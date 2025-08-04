# 🤖 AI Voice Call Assistant

A complete AI voice call assistant that auto-answers phone calls, understands speech, and responds with AI-generated content using natural voice synthesis.

## ✨ Features

- 📞 **Auto-answer calls** with Twilio
- 🎤 **Speech-to-text** conversion
- 🤖 **GPT-4o AI** responses
- 🔊 **Natural voice synthesis** with ElevenLabs
- 🔄 **Conversational flow** with continuous listening
- 🚀 **Production ready** with error handling

## 🛠️ Prerequisites

Before you start, you need these API keys:

| Service | Get API Key | What You Need |
|---------|-------------|---------------|
| **OpenAI** | [Get API Key](https://platform.openai.com/account/api-keys) | GPT-4o access |
| **Twilio** | [Sign Up](https://twilio.com) | Account SID, Auth Token, Phone Number |
| **ElevenLabs** | [Sign Up](https://elevenlabs.io) | API Key, Voice ID |

## 🚀 Quick Setup

### 1. Clone & Install
```bash
git clone <your-repo>
cd auto-call
npm install
```

### 2. Configure Environment
```bash
# Copy the example file
cp env.example .env

# Edit .env with your API keys
nano .env
```

### 3. Get Your API Keys

#### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/account/api-keys)
2. Create new API key
3. Add to `.env`: `OPENAI_API_KEY=sk-...`

#### Twilio Setup
1. Sign up at [Twilio](https://twilio.com)
2. Get Account SID and Auth Token from Console
3. Buy a phone number ($1/month)
4. Add to `.env`:
   ```
   TWILIO_ACCOUNT_SID=AC...
   TWILIO_AUTH_TOKEN=...
   TWILIO_PHONE_NUMBER=+1234567890
   ```

#### ElevenLabs Setup
1. Sign up at [ElevenLabs](https://elevenlabs.io)
2. Get API key from Profile
3. Choose a voice ID (or create custom voice)
4. Add to `.env`:
   ```
   ELEVENLABS_API_KEY=...
   ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
   ```

### 4. Run Locally
```bash
npm run dev
```

### 5. Expose with ngrok
```bash
npx ngrok http 3000
```

### 6. Configure Twilio Webhook
1. Go to [TwiML Bins](https://www.twilio.com/console/runtime/twiml-bins)
2. Create new bin with content from `twiml-config.xml`
3. Replace `your-ngrok-url.ngrok.io` with your actual ngrok URL
4. Go to Phone Numbers → Manage → Active numbers
5. Click your number → Voice & Fax
6. Set webhook to your TwiML Bin URL

## 📞 Test Your Assistant

1. Call your Twilio phone number
2. The AI will greet you
3. Speak naturally - it will understand and respond
4. Have a conversation!

## 🏗️ Project Structure

```
auto-call/
├── server.js          # Main Express server
├── package.json       # Dependencies
├── env.example        # Environment template
├── twiml-config.xml   # Twilio TwiML config
├── audio/             # Generated TTS files
└── README.md          # This file
```

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Server status |
| `/health` | GET | Health check |
| `/voice` | POST | Twilio webhook |

## 🚀 Production Deployment

### Option 1: Railway (Recommended)
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy
railway login
railway init
railway up
```

### Option 2: Render
1. Connect your GitHub repo
2. Set environment variables
3. Deploy automatically

### Option 3: Vercel
```bash
npm i -g vercel
vercel
```

## 🔧 Customization

### Change AI Personality
Edit the system prompt in `server.js`:
```javascript
content: `You are a helpful AI assistant answering phone calls. 
Keep responses concise, friendly, and conversational. 
Respond as if you're talking on the phone - natural and engaging.
Limit responses to 2-3 sentences maximum for better phone conversation flow.`
```

### Change Voice
1. Go to ElevenLabs Voice Library
2. Choose different voice ID
3. Update `ELEVENLABS_VOICE_ID` in `.env`

### Add Website Context
Modify `getAIResponse()` to include your website data:
```javascript
const websiteContext = "Your company info, services, pricing...";
// Add to system message
```

## 🐛 Troubleshooting

### Common Issues

**"Invalid API Key"**
- Check your `.env` file
- Verify API keys are correct
- Ensure no extra spaces

**"Webhook Error"**
- Check ngrok is running
- Verify TwiML Bin URL
- Check server logs

**"No Speech Detected"**
- Speak clearly
- Check microphone
- Increase timeout in TwiML

### Debug Mode
```bash
DEBUG=* npm run dev
```

## 📊 Monitoring

Check server health:
```bash
curl http://localhost:3000/health
```

View logs:
```bash
npm run dev
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - feel free to use for commercial projects!

## 🆘 Support

- Check the troubleshooting section
- Review Twilio/OpenAI/ElevenLabs docs
- Open an issue for bugs

---

**Ready to build your AI assistant? Let's go! 🚀** 