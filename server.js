import express from 'express';
import { config } from 'dotenv';
import axios from 'axios';
import twilio from 'twilio';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/audio', express.static('audio'));

// Create audio directory if it doesn't exist
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const audioDir = path.join(__dirname, 'audio');

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

// Initialize Twilio client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Main voice webhook endpoint
app.post('/voice', async (req, res) => {
  try {
    const response = new twilio.twiml.VoiceResponse();
    const userSpeech = req.body.SpeechResult;
    const callSid = req.body.CallSid;

    console.log('📞 Incoming call from:', req.body.From);
    console.log('🗣️ User speech:', userSpeech);

    if (!userSpeech) {
      // Initial greeting
      response.gather({
        input: 'speech',
        timeout: 5,
        action: '/voice',
        method: 'POST',
        speechTimeout: 'auto'
      }).say({
        voice: 'alice'
      }, 'Hello! I\'m your AI assistant. How can I help you today?');
    } else {
      // Process user speech with OpenAI
      const aiResponse = await getAIResponse(userSpeech);
      console.log('🤖 AI Response:', aiResponse);

      // Generate TTS audio
      const audioUrl = await generateTTS(aiResponse, callSid);
      
      // Play the AI response
      if (audioUrl) {
        response.play(audioUrl);
      } else {
        // Fallback to Twilio's built-in TTS
        response.say({
          voice: 'alice'
        }, aiResponse);
      }
      
      // Continue listening for more input
      response.gather({
        input: 'speech',
        timeout: 5,
        action: '/voice',
        method: 'POST',
        speechTimeout: 'auto'
      }).say({
        voice: 'alice'
      }, 'Is there anything else I can help you with?');
    }

    res.type('text/xml');
    res.send(response.toString());
  } catch (error) {
    console.error('❌ Error in voice webhook:', error);
    const response = new twilio.twiml.VoiceResponse();
    response.say('Sorry, I encountered an error. Please try again.');
    res.type('text/xml');
    res.send(response.toString());
  }
});

// OpenAI GPT-4o integration
async function getAIResponse(userMessage) {
  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a helpful AI assistant answering phone calls. 
          Keep responses concise, friendly, and conversational. 
          Respond as if you're talking on the phone - natural and engaging.
          Limit responses to 2-3 sentences maximum for better phone conversation flow.`
        },
        {
          role: 'user',
          content: userMessage
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('❌ OpenAI API Error:', error.response?.data || error.message);
    return 'I apologize, but I\'m having trouble processing your request right now. Please try again.';
  }
}

// ElevenLabs TTS integration
async function generateTTS(text, callSid) {
  try {
    const response = await axios.post(
      `https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID}`,
      {
        text: text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.5
        }
      },
      {
        headers: {
          'xi-api-key': process.env.ELEVENLABS_API_KEY,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );

    // Save audio file
    const filename = `response_${callSid}_${Date.now()}.mp3`;
    const filepath = path.join(audioDir, filename);
    fs.writeFileSync(filepath, response.data);

    // Return public URL (use ngrok URL for development)
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://your-domain.com' 
      : 'https://a242503f8ef4.ngrok-free.app';
    
    return `${baseUrl}/audio/${filename}`;
  } catch (error) {
    console.error('❌ ElevenLabs TTS Error:', error.response?.data || error.message);
    // Fallback to Twilio's built-in TTS
    return null;
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    services: {
      openai: !!process.env.OPENAI_API_KEY,
      twilio: !!process.env.TWILIO_ACCOUNT_SID,
      elevenlabs: !!process.env.ELEVENLABS_API_KEY
    }
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'AI Voice Call Assistant is running!',
    endpoints: {
      voice: 'POST /voice - Twilio webhook endpoint',
      health: 'GET /health - Health check'
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 AI Voice Call Assistant running on port ${port}`);
  console.log(`📞 Voice webhook: http://localhost:${port}/voice`);
  console.log(`🏥 Health check: http://localhost:${port}/health`);
}); 