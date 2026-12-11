require('dotenv').config();
const { TravelAgentBot } = require('./src/telegram/index.js');
const bot = new TravelAgentBot();
console.log('Bot created successfully');
console.log('clarificationManager type:', typeof bot.clarificationManager);
console.log('llmProvider type:', typeof bot.llmProvider);
console.log('tourvisorController type:', typeof bot.tourvisorController);
