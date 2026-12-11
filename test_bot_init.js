require('dotenv').config();
const { TravelAgentBot } = require('./src/telegram/index.js');
const bot = new TravelAgentBot();
console.log('✅ TravelAgentBot created successfully');
console.log('🤖 bot.bot type:', typeof bot.bot);
console.log('📋 handlers registered:', Object.keys(bot.bot.handlers));
console.log('🔢 current offset:', bot.bot.offset);
console.log('�running:', bot.bot.running);
