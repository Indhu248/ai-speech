# 🚀 Deployment Guide

## Quick Deploy Options

### 1. Railway (Recommended - Free Tier)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Set environment variables
railway variables set OPENAI_API_KEY=your_key
railway variables set TWILIO_ACCOUNT_SID=your_sid
railway variables set TWILIO_AUTH_TOKEN=your_token
railway variables set TWILIO_PHONE_NUMBER=your_number
railway variables set ELEVENLABS_API_KEY=your_key
railway variables set ELEVENLABS_VOICE_ID=your_voice_id

# Deploy
railway up

# Get your URL
railway domain
```

### 2. Render (Free Tier)

1. **Connect Repository**
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repo

2. **Configure Service**
   - **Name**: `auto-call-ai`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

3. **Set Environment Variables**
   ```
   OPENAI_API_KEY=your_key
   TWILIO_ACCOUNT_SID=your_sid
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_PHONE_NUMBER=your_number
   ELEVENLABS_API_KEY=your_key
   ELEVENLABS_VOICE_ID=your_voice_id
   NODE_ENV=production
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)

### 3. Vercel (Free Tier)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables
vercel env add OPENAI_API_KEY
vercel env add TWILIO_ACCOUNT_SID
vercel env add TWILIO_AUTH_TOKEN
vercel env add TWILIO_PHONE_NUMBER
vercel env add ELEVENLABS_API_KEY
vercel env add ELEVENLABS_VOICE_ID

# Redeploy with env vars
vercel --prod
```

### 4. Heroku (Paid)

```bash
# Install Heroku CLI
# Create app
heroku create your-app-name

# Set environment variables
heroku config:set OPENAI_API_KEY=your_key
heroku config:set TWILIO_ACCOUNT_SID=your_sid
heroku config:set TWILIO_AUTH_TOKEN=your_token
heroku config:set TWILIO_PHONE_NUMBER=your_number
heroku config:set ELEVENLABS_API_KEY=your_key
heroku config:set ELEVENLABS_VOICE_ID=your_voice_id
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

## Post-Deployment Setup

### 1. Update Twilio Webhook

1. Go to [Twilio Console](https://console.twilio.com)
2. Navigate to Phone Numbers → Manage → Active numbers
3. Click your phone number
4. Under "Voice & Fax" section:
   - Set "Webhook" to: `https://your-domain.com/voice`
   - Set HTTP method to: `POST`

### 2. Test Your Deployment

```bash
# Test health endpoint
curl https://your-domain.com/health

# Expected response:
{
  "status": "OK",
  "timestamp": "2025-08-04T08:34:07.458Z",
  "services": {
    "openai": true,
    "twilio": true,
    "elevenlabs": true
  }
}
```

### 3. Call Your Number

1. Dial your Twilio phone number
2. You should hear: "Hello! I'm your AI assistant. How can I help you today?"
3. Speak naturally and get AI responses!

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | ✅ | Your OpenAI API key |
| `TWILIO_ACCOUNT_SID` | ✅ | Twilio Account SID |
| `TWILIO_AUTH_TOKEN` | ✅ | Twilio Auth Token |
| `TWILIO_PHONE_NUMBER` | ✅ | Your Twilio phone number |
| `ELEVENLABS_API_KEY` | ✅ | ElevenLabs API key |
| `ELEVENLABS_VOICE_ID` | ✅ | ElevenLabs voice ID |
| `PORT` | ❌ | Server port (default: 3000) |
| `NODE_ENV` | ❌ | Environment (development/production) |

## Troubleshooting

### Common Issues

**"Application Error"**
- Check environment variables are set
- Verify API keys are valid
- Check deployment logs

**"Webhook Error"**
- Ensure Twilio webhook URL is correct
- Check server is accessible
- Verify HTTPS (required for production)

**"Audio Not Playing"**
- Check ElevenLabs API key
- Verify voice ID exists
- Check audio file generation

### Debug Commands

```bash
# Check deployment logs
railway logs
# or
heroku logs --tail

# Test API endpoints
curl https://your-domain.com/health
curl -X POST https://your-domain.com/voice

# Check environment variables
railway variables
# or
heroku config
```

## Cost Estimation

### Monthly Costs (Approximate)

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| **Railway** | $0 (limited) | $5-20 |
| **Render** | $0 (limited) | $7-25 |
| **Vercel** | $0 (limited) | $20+ |
| **Twilio** | $1 (phone) | $1 + usage |
| **OpenAI** | $0 (limited) | $5-50 |
| **ElevenLabs** | $0 (limited) | $5-22 |

**Total**: ~$10-50/month for full production use

## Security Best Practices

1. **Never commit `.env` files**
2. **Use environment variables** for all secrets
3. **Enable HTTPS** in production
4. **Set up monitoring** and alerts
5. **Regular API key rotation**
6. **Rate limiting** for production use

---

**Ready to deploy? Choose your platform and follow the steps above! 🚀** 