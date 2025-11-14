const axios = require('axios');

module.exports = {
  name: 'status',
  description: 'Check Minecraft Bedrock server status using mcstatus.io',
  async execute(message) {
    const url = process.env.MCSTATUS_URL;
    console.log('Querying:', url);

    try {
      const response = await axios.get(url);
      const data = response.data;

      console.log("Raw server response:", data);

      if (data.online) {
        const players = data.players?.online ?? "N/A";
        const max = data.players?.max ?? "N/A";

        message.reply(`🟢 **Server is online!**\n👥 Players: ${players}/${max}`);
      } else {
        message.reply('🔴 Server is offline or unreachable.');
      }
    } catch (error) {
      console.error('Axios error:', error);
      message.reply('⚠️ Error fetching server status.');
    }
  }
};