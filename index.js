const { Telegraf } = require('telegraf');
const express = require('express');

const bot = new Telegraf(process.env.BOT_TOKEN);
const app = express();

const ADMIN_ID = 0; // နောက်မှ Admin ID ထည့်မယ်

let botActive = true;

bot.start((ctx) => {
    ctx.reply('🔥 NONSTOP BOT ONLINE!');
});

bot.command('status', (ctx) => {
    ctx.reply(botActive ? '🟢 BOT ACTIVE' : '🔴 BOT STOPPED');
});

app.get('/', (req, res) => {
    res.send('NONSTOP BOT IS ONLINE!');
});

app.listen(process.env.PORT || 3000);

bot.launch();

console.log('NONSTOP BOT STARTED!');