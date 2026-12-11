#!/usr/bin/env node
require('dotenv').config();
const { TravelAgentBot } = require('./src/telegram/index.js');
const bot = new TravelAgentBot();
console.log('✅ TravelAgentBot created');
console.log('🔢 offset:', bot.bot.offset);
console.log('🏃 running:', bot.bot.running);
console.log('📋 handlers:', Object.keys(bot.bot.handlers));
