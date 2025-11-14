const express = require('express');
const MinecraftServerUtil = require('minecraft-server-util');
require('dotenv').config();

const app = express();
const ip = process.env.BEDROCK_IP;
const port = parseInt(process.env.BEDROCK_PORT);

app.get('/status', async (req, res) => {
  try {
    // 🔽 This is where you put it
    const result = await MinecraftServerUtil.statusBedrock(ip, port);
    console.log('✅ Query success:', result);

    res.json({
      online: true,
      motd: result.motd.clean,
      players: result.players
    });
  } catch (error) {
    console.error('❌ Query failed:', error);
    res.json({ online: false });
  }
});

app.listen(3000, () => console.log('🛠️ Proxy running on http://localhost:3000/status'));