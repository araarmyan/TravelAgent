require('dotenv').config();
const { TravelAgentBot } = require('./src/telegram/index.js');
const bot = new TravelAgentBot();
console.log('✅ TravelAgentBot created');
console.log('🔢 Starting polling...');

bot.bot.startPolling();

console.log('⏳ Polling started - offset:', bot.bot.offset);
console.log('🏃 running:', bot.bot.running);
