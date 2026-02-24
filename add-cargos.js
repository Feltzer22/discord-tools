// Cria APENAS os cargos STAFF e SSP no servidor
require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  PermissionFlagsBits,
} = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const NOVOS_CARGOS = [
  { name: "STAFF", color: "#1ABC9C", hoist: true },
  { name: "SSP", color: "#FFD700", hoist: true },
  { name: "Alto Escalão", color: "#9B59B6", hoist: true },
];

client.once("ready", async () => {
  console.log(`🤖 Bot: ${client.user.tag}`);
  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.error("❌ Servidor não encontrado!");
    process.exit(1);
  }

  console.log(`🏠 Servidor: ${guild.name}\n`);

  for (const c of NOVOS_CARGOS) {
    try {
      // Permissões: ver tudo, escrever tudo, mas SEM admin
      await guild.roles.create({
        name: c.name,
        color: c.color,
        hoist: c.hoist,
        mentionable: true,
        permissions: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.Connect,
          PermissionFlagsBits.Speak,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
          PermissionFlagsBits.AddReactions,
          PermissionFlagsBits.ManageMessages,
          PermissionFlagsBits.MuteMembers,
          PermissionFlagsBits.MoveMembers,
        ],
        reason: "Setup GTM - cargo adicional",
      });
      console.log(`✅ Cargo criado: ${c.name}`);
    } catch (e) {
      console.error(`❌ ${c.name}: ${e.message}`);
    }
  }

  console.log(
    "\n✅ Pronto! Agora vá no Discord e arraste os cargos na posição certa.",
  );
  console.log(
    "   Lembre-se de dar permissão de ver/escrever nos canais restritos manualmente.",
  );
  setTimeout(() => {
    client.destroy();
    process.exit(0);
  }, 2000);
});

client.login(process.env.BOT_TOKEN);
