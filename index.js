// Main Entry Point for TravelAgent
// Initializes and starts the Telegram-based AI travel agent

// Ensure Node.js environment is compatible with Playwright
require('module').Module._initPaths();

// ⚠️ MUST BE FIRST: Load environment variables before importing any project modules
require('dotenv').config();

const requiredEnv = ['TELEGRAM_BOT_TOKEN'];
const missingEnv = requiredEnv.filter(key => !process.env[key]);

if (missingEnv.length > 0) {
  console.error(`❌ Missing required environment variable: ${missingEnv[0]}`);
  console.error('Please set it in .env file or as a system environment variable.');
  process.exit(1);
}

const { TravelAgentBot } = require('./src/telegram/index.js');

console.log('🚀 TravelAgent starting...');
console.log('📱 Telegram bot initializing...');
console.log('🌐 Tourvisor browser automation ready');
console.log('🧠 LLM provider: Ollama (qwen3:8b)');
console.log('');

// Start the bot - single point of startup
try {
  const bot = new TravelAgentBot();
  console.log('✅ TravelAgent is running!');
  console.log('💬 Talk to the bot on Telegram');
  console.log('   Use /start to begin, or just send a travel query.');
  console.log('');

  // Start Telegram bot polling - single entry point
  bot.bot.startPolling();
} catch (error) {
  console.error('❌ Failed to start TravelAgent:', error.message);
  process.exit(1);
}