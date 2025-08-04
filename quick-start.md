# ⚡ Quick Start Guide

## Get Your AI Assistant Running in 5 Minutes

### 1. Setup Environment
```bash
# Run the interactive setup
npm run setup
```

### 2. Start Server
```bash
npm run dev
```

### 3. Expose with ngrok
```bash
npx ngrok http 3000
```

### 4. Configure Twilio
1. Copy your ngrok URL (e.g., `https://abc123.ngrok.io`)
2. Go to [TwiML Bins](https://www.twilio.com/console/runtime/twiml-bins)
3. Create new bin with this content:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather 
    input="speech" 
    timeout="5" 
    action="https://YOUR-NGROK-URL/voice" 
    method="POST"
    speechTimeout="auto">
    <Say voice="alice">Hello! I'm your AI assistant. How can I help you today?</Say>
  </Gather>
</Response>
```
4. Go to Phone Numbers → Your Number → Voice & Fax
5. Set webhook to your TwiML Bin URL

### 5. Test!
Call your Twilio number and start talking! 🎉

---

## Need API Keys?

### OpenAI
- Go to [OpenAI Platform](https://platform.openai.com/account/api-keys)
- Create new API key
- Copy the `sk-...` key

### Twilio
- Sign up at [Twilio](https://twilio.com)
- Get Account SID and Auth Token from Console
- Buy a phone number ($1/month)

### ElevenLabs
- Sign up at [ElevenLabs](https://elevenlabs.io)
- Get API key from Profile
- Use default voice ID: `21m00Tcm4TlvDq8ikWAM`

---

## Troubleshooting

**Server won't start?**
```bash
npm install
npm run dev
```

**API errors?**
```bash
npm run setup
```

**Webhook not working?**
- Check ngrok is running
- Verify TwiML Bin URL
- Test with: `curl https://your-ngrok-url/health`

---

**That's it! Your AI assistant is ready! 🚀** 