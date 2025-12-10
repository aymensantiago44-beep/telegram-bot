import TelegramBot from "node-telegram-bot-api";
import express from "express";

const TOKEN = "8597662973:AAGg7HexP8yFSa9IA6ixaxh4wtCzlBTb8uQ";
const bot = new TelegramBot(TOKEN, { polling: true });

// Endpoint para Railway
const app = express();
app.get("/", (req, res) => res.send("Bot está funcionando!"));
app.listen(3000);

// Comando /start
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Olá! O teu bot está ativo 😄");
});
