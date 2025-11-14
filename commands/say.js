module.exports = {
  name: 'say',
  description: 'Send a message to the SMP status channel',
  async execute(message, args) {
    const text = args.join(' ');
    if (!text) return message.reply("🗣️ What should I say?");

    const smpChannelId = '1438750352659845211'; // your actual SMP channel ID

    try {
      const smpChannel = await message.client.channels.fetch(smpChannelId);
      if (!smpChannel) return message.reply("❌ SMP channel not found.");

      await smpChannel.send(text);
      await message.react('✅'); // confirms success
    } catch (err) {
      console.error("Failed to send message:", err);
      message.reply("❌ Couldn't send message to SMP channel.");
    }
  }
};