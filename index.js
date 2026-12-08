
const { Telegraf } = require('telegraf');
const express = require('express');

const bot = new Telegraf(process.env.BOT_TOKEN);
const app = express();

let botActive = true;
let promoActive = false;
let promoMessage = '🔥 NONSTOP BOT Promotion!';
let promoTimer;

bot.start((ctx) => {
    ctx.reply('🔥 NONSTOP BOT ONLINE!');
});

bot.command('myid', (ctx) => {
    ctx.reply(`🆔 Your ID: ${ctx.from.id}`);
});

bot.command('status', (ctx) => {
    ctx.reply(
        `🟢 BOT: ${botActive ? 'ACTIVE' : 'STOPPED'}\n` +
        `📢 PROMOTION: ${promoActive ? 'ON' : 'OFF'}`
    );
});

bot.command('promo_on', (ctx) => {
    promoActive = true;
    ctx.reply('🟢 Promotion ON');
});

bot.command('promo_off', (ctx) => {
    promoActive = false;
    clearInterval(promoTimer);
    ctx.reply('🔴 Promotion OFF');
});

bot.command('setpromo', (ctx) => {
    const message = ctx.message.text.replace('/setpromo', '').trim();

    if (!message) {
        return ctx.reply('အသုံးပြုပုံ: /setpromo ကြော်ငြာစာ');
    }

    promoMessage = message;
    ctx.reply('✅ Promotion message saved!');
});

app.get('/', (req, res) => {
    res.send('NONSTOP BOT IS ONLINE!');
});

app.listen(process.env.PORT || 3000);

bot.launch();

console.log('NONSTOP BOT STARTED!');
