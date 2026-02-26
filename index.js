import TelegramBot from 'node-telegram-bot-api';
import fetch from 'node-fetch';

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, {
  polling: true
});

bot.on('message', async (msg) => {
  if (!msg.text) return;

  try {
    const res = await fetch("https://api.moonshot.cn/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.KIMI_API_KEY}`
      },
      body: JSON.stringify({
        model: "moonshot-v1-8k",
        messages: [
          { role: "user", content: msg.text }
        ]
      })
    });

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || "Немає відповіді";

    await bot.sendMessage(msg.chat.id, reply);

  } catch (err) {
    console.error(err);
    bot.sendMessage(msg.chat.id, "Помилка при зверненні до Kimi.");
  }
});

console.log("Bot started");