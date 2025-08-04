#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

console.log('🤖 AI Voice Call Assistant Setup\n');

async function setup() {
  try {
    // Check if .env exists
    const envPath = path.join(__dirname, '.env');
    if (fs.existsSync(envPath)) {
      const overwrite = await question('⚠️  .env file already exists. Overwrite? (y/N): ');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Setup cancelled.');
        rl.close();
        return;
      }
    }

    console.log('\n📝 Let\'s configure your environment variables:\n');

    // OpenAI
    console.log('🔑 OpenAI Configuration:');
    const openaiKey = await question('Enter your OpenAI API key: ');
    
    // Twilio
    console.log('\n📞 Twilio Configuration:');
    const twilioSid = await question('Enter your Twilio Account SID: ');
    const twilioToken = await question('Enter your Twilio Auth Token: ');
    const twilioPhone = await question('Enter your Twilio phone number (+1234567890): ');
    
    // ElevenLabs
    console.log('\n🔊 ElevenLabs Configuration:');
    const elevenLabsKey = await question('Enter your ElevenLabs API key: ');
    const elevenLabsVoice = await question('Enter your ElevenLabs Voice ID (or press Enter for default): ') || '21m00Tcm4TlvDq8ikWAM';

    // Create .env content
    const envContent = `# OpenAI Configuration
OPENAI_API_KEY=${openaiKey}

# Twilio Configuration
TWILIO_ACCOUNT_SID=${twilioSid}
TWILIO_AUTH_TOKEN=${twilioToken}
TWILIO_PHONE_NUMBER=${twilioPhone}

# ElevenLabs Configuration
ELEVENLABS_API_KEY=${elevenLabsKey}
ELEVENLABS_VOICE_ID=${elevenLabsVoice}

# Server Configuration
PORT=3000
NODE_ENV=development
`;

    // Write .env file
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ .env file created successfully!');

    // Test API connections
    console.log('\n🧪 Testing API connections...');
    
    // Test OpenAI
    try {
      await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o',
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 10
      }, {
        headers: { 'Authorization': `Bearer ${openaiKey}` }
      });
      console.log('✅ OpenAI API: Connected');
    } catch (error) {
      console.log('❌ OpenAI API: Failed -', error.response?.data?.error?.message || error.message);
    }

    // Test ElevenLabs
    try {
      await axios.get('https://api.elevenlabs.io/v1/voices', {
        headers: { 'xi-api-key': elevenLabsKey }
      });
      console.log('✅ ElevenLabs API: Connected');
    } catch (error) {
      console.log('❌ ElevenLabs API: Failed -', error.response?.data?.detail || error.message);
    }

    console.log('\n🎉 Setup complete!');
    console.log('\nNext steps:');
    console.log('1. Run: npm run dev');
    console.log('2. In another terminal: npx ngrok http 3000');
    console.log('3. Configure Twilio webhook with ngrok URL');
    console.log('4. Call your Twilio number to test!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    rl.close();
  }
}

setup(); 