require('dotenv').config();
const fs = require('fs');
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const commands = new Map();
fs.readdirSync('./commands').forEach(file => {
  const command = require(`./commands/${file}`);
  commands.set(command.name, command);
});

client.on('messageCreate', message => {
  if (!message.content.startsWith('!') || message.author.bot) return;

  const cmd = message.content.slice(1).split(' ')[0];
  const args = message.content.slice(cmd.length + 2).split(' ');
  if (commands.has(cmd)) {
    commands.get(cmd).execute(message, args);
  }
});

client.once('ready', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);

  const channelId = '1438750352659845211';
  const channel = client.channels.cache.get(channelId);
  if (channel) {
    channel.send("👋 Hello! Kitara's SMP bot is now online.");
  } else {
    console.error("❌ Channel not found.");
  }
});

client.login(process.env.TOKEN);