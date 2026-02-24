// =====================================================
// 🏍️ GTM - Grupo Tático de Motos | Discord Setup
// =====================================================
// Servidor simples e bem estruturado para o GTM.
// Execute UMA VEZ e depois remova o bot!
// =====================================================

require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  PermissionFlagsBits,
  ChannelType,
  EmbedBuilder,
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

// =====================================================
// CARGOS — Hierarquia GTM
// =====================================================
const CARGOS = [
  { name: "Aguardando set", color: "#9B59B6", hoist: false },
  { name: "Estagiário", color: "#95A5A6", hoist: true },
  { name: "Operador", color: "#3498DB", hoist: true },
  { name: "Operador Sênior", color: "#2ECC71", hoist: true },
  { name: "Supervisor", color: "#E67E22", hoist: true },
  { name: "Instrutor", color: "#E91E63", hoist: true },
  { name: "Sub Comando GTM", color: "#E74C3C", hoist: true, admin: true },
  { name: "Comando GTM", color: "#F1C40F", hoist: true, admin: true },
  { name: "Alto Escalão", color: "#9B59B6", hoist: true, fullAccess: true },
  { name: "STAFF", color: "#1ABC9C", hoist: true, fullAccess: true },
  { name: "SSP", color: "#FFD700", hoist: true, fullAccess: true },
];

// Grupos de acesso
const FULL_ACCESS = ["SSP", "STAFF", "Alto Escalão"]; // Veem tudo, escrevem tudo, mas sem admin
const COMANDO = ["Comando GTM", "Sub Comando GTM"];
const STAFF_GTM = ["Comando GTM", "Sub Comando GTM", "Supervisor", "Instrutor"];
const MEMBROS = [
  "Comando GTM",
  "Sub Comando GTM",
  "Supervisor",
  "Instrutor",
  "Operador Sênior",
  "Operador",
  "Estagiário",
];

// =====================================================
// CATEGORIAS E CANAIS
//
// acesso:
//   "todos"     → @everyone vê
//   "membros"   → só quem tem cargo GTM
//   "staff"     → Supervisor, Instrutor, Sub Cmd, Cmd
//   "comando"   → Sub Cmd + Cmd
//
// escrita:
//   "ninguem"   → ninguém escreve (read-only total)
//   "comando"   → só Comando escreve
//   "staff"     → só Staff escreve
//   "todos"     → todos que veem podem escrever
// =====================================================

const CATEGORIAS = [
  {
    name: "RECEPÇÃO",
    acesso: "todos",
    escrita: "ninguem",
    canais: [
      {
        name: "👋・bem-vindos",
        type: "text",
        topic: "Bem-vindo ao GTM — Grupo Tático de Motos.",
      },
      {
        name: "📜・regras",
        type: "text",
        topic: "Regras do servidor. Leitura obrigatória.",
      },
      {
        name: "📋・pedir-set",
        type: "text",
        topic: "Solicite seu cargo aqui.",
      },
    ],
  },
  {
    name: "INFORMAÇÕES",
    acesso: "membros",
    escrita: "comando",
    canais: [
      {
        name: "🔔・avisos",
        type: "text",
        topic: "Comunicados oficiais do GTM.",
      },
      {
        name: "📖・manual",
        type: "text",
        topic: "Manual de Conduta GTM Rise.",
      },
      {
        name: "📊・hierarquia",
        type: "text",
        topic: "Estrutura hierárquica da unidade.",
      },
      { name: "🏆・promoções", type: "text", topic: "Registro de promoções." },
      {
        name: "⚠️・advertências",
        type: "text",
        topic: "Registro de advertências e punições.",
      },
    ],
  },
  {
    name: "CARREIRA",
    acesso: "membros",
    escrita: "todos",
    canais: [
      {
        name: "📝・solicitar-up",
        type: "text",
        topic: "Solicite sua promoção aqui.",
      },
      {
        name: "🔴・registrar-ausência",
        type: "text",
        topic: "Informe ausências e afastamentos.",
      },
      {
        name: "📄・relatórios",
        type: "text",
        topic: "Relatórios de patrulha e operações.",
      },
    ],
  },
  {
    name: "OPERACIONAL",
    acesso: "membros",
    escrita: "todos",
    canais: [
      {
        name: "🚔・patrulhamento",
        type: "text",
        topic: "Coordenação de patrulhas.",
      },
      {
        name: "🚨・ocorrências",
        type: "text",
        topic: "Registro de ocorrências.",
      },
      { name: "🗓️・escalas", type: "text", topic: "Escalas de serviço." },
    ],
  },
  {
    name: "COMANDO GTM",
    acesso: "comando",
    escrita: "todos",
    canais: [
      {
        name: "💬・chat-comando",
        type: "text",
        topic: "Chat interno do comando.",
      },
      {
        name: "📋・ordens-de-serviço",
        type: "text",
        topic: "Ordens e diretrizes.",
      },
      {
        name: "📊・controle-efetivo",
        type: "text",
        topic: "Controle de membros e atividade.",
      },
      {
        name: "📝・alinhamento",
        type: "text",
        topic: "Alinhamentos internos do comando.",
      },
    ],
  },
  {
    name: "STAFF",
    acesso: "staff",
    escrita: "todos",
    canais: [
      {
        name: "💬・chat-staff",
        type: "text",
        topic: "Chat dos supervisores e instrutores.",
      },
      {
        name: "🎓・treinamentos",
        type: "text",
        topic: "Agendamento e registro de treinamentos.",
      },
      {
        name: "📝・avaliações",
        type: "text",
        topic: "Avaliações de estagiários e operadores.",
      },
    ],
  },
  {
    name: "INTERVALO 🍵",
    acesso: "membros",
    escrita: "todos",
    canais: [
      { name: "💬・chat-geral", type: "text", topic: "Conversa livre." },
      {
        name: "📷・fotos",
        type: "text",
        topic: "Fotos das operações e momentos.",
      },
      { name: "🎬・clipes", type: "text", topic: "Clipes e vídeos." },
      {
        name: "💡・sugestões",
        type: "text",
        topic: "Sugestões para a unidade.",
      },
    ],
  },
  {
    name: "CANAIS DE VOZ",
    acesso: "membros",
    escrita: "todos",
    canais: [
      { name: "Sala de Espera", type: "voice" },
      { name: "Patrulha 01", type: "voice" },
      { name: "Patrulha 02", type: "voice" },
      { name: "Bate-Papo", type: "voice" },
    ],
  },
  {
    name: "VOZ ・ COMANDO",
    acesso: "comando",
    escrita: "todos",
    canais: [{ name: "Reunião", type: "voice" }],
  },
];

// =====================================================
// FUNÇÕES
// =====================================================

function getCargos(cargosMap, grupo) {
  const nomes =
    grupo === "comando"
      ? COMANDO
      : grupo === "staff"
        ? STAFF_GTM
        : grupo === "membros"
          ? MEMBROS
          : [];
  return nomes.map((n) => cargosMap[n]).filter(Boolean);
}

function getFullAccessCargos(cargosMap) {
  return FULL_ACCESS.map((n) => cargosMap[n]).filter(Boolean);
}

function buildPerms(guild, cargosMap, acesso, escrita) {
  const ow = [];

  if (acesso === "todos" && escrita === "todos") return [];

  // Read-only total (recepção) — ninguém escreve, todos veem
  if (acesso === "todos" && escrita === "ninguem") {
    ow.push({
      id: guild.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.ReadMessageHistory,
      ],
      deny: [
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.AddReactions,
        PermissionFlagsBits.CreatePublicThreads,
      ],
    });
    // Comando pode escrever no pedir-set pra dar set
    for (const c of getCargos(cargosMap, "comando")) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
        ],
      });
    }
    // STAFF e SSP também escrevem em tudo
    for (const c of getFullAccessCargos(cargosMap)) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
        ],
      });
    }
    return ow;
  }

  // Todos veem, só grupo X escreve
  if (acesso === "todos" && escrita !== "todos") {
    ow.push({
      id: guild.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.ReadMessageHistory,
      ],
      deny: [
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.AddReactions,
      ],
    });
    for (const c of getCargos(cargosMap, escrita)) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
        ],
      });
    }
    // STAFF e SSP também escrevem
    for (const c of getFullAccessCargos(cargosMap)) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
        ],
      });
    }
    return ow;
  }

  // Restrito a grupo + escrita
  // Esconder de @everyone
  ow.push({
    id: guild.id,
    deny: [PermissionFlagsBits.ViewChannel],
  });

  // STAFF e SSP sempre veem e escrevem em canais restritos
  for (const c of getFullAccessCargos(cargosMap)) {
    ow.push({
      id: c.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
        PermissionFlagsBits.Connect,
        PermissionFlagsBits.Speak,
        PermissionFlagsBits.AttachFiles,
        PermissionFlagsBits.EmbedLinks,
        PermissionFlagsBits.AddReactions,
      ],
    });
  }

  const grupoAcesso = getCargos(cargosMap, acesso);
  const grupoEscrita =
    escrita === "todos" ? grupoAcesso : getCargos(cargosMap, escrita);

  if (escrita === "todos" || escrita === acesso) {
    // Quem vê, escreve
    for (const c of grupoAcesso) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.Connect,
          PermissionFlagsBits.Speak,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
          PermissionFlagsBits.AddReactions,
        ],
      });
    }
  } else {
    // Grupo vê mas não escreve
    for (const c of grupoAcesso) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.Connect,
          PermissionFlagsBits.Speak,
        ],
        deny: [PermissionFlagsBits.SendMessages],
      });
    }
    // Grupo escrita pode escrever
    for (const c of grupoEscrita) {
      ow.push({
        id: c.id,
        allow: [
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.EmbedLinks,
        ],
      });
    }
  }

  return ow;
}

async function limparCanaisPadrao(guild) {
  console.log("\n🧹 Limpando canais padrão...");
  for (const [, ch] of guild.channels.cache) {
    if (["general", "geral"].includes(ch.name.toLowerCase())) {
      try {
        await ch.delete("Setup GTM");
        console.log(`   🗑️  #${ch.name}`);
      } catch {}
    }
  }
}

async function criarCargos(guild) {
  console.log("\n🎖️  Criando cargos...\n");
  const map = {};
  for (let i = 0; i < CARGOS.length; i++) {
    const c = CARGOS[i];
    try {
      const role = await guild.roles.create({
        name: c.name,
        color: c.color,
        hoist: c.hoist,
        mentionable: true,
        position: i + 1,
        permissions: c.admin ? [PermissionFlagsBits.Administrator] : [],
        reason: "Setup GTM",
      });
      map[c.name] = role;
      console.log(`   ✅ ${c.name}`);
    } catch (e) {
      console.error(`   ❌ ${c.name}: ${e.message}`);
    }
  }
  return map;
}

async function criarCanais(guild, cargos) {
  console.log("\n📁 Criando canais...\n");
  for (const cat of CATEGORIAS) {
    try {
      const perms = buildPerms(guild, cargos, cat.acesso, cat.escrita);
      const categoria = await guild.channels.create({
        name: cat.name,
        type: ChannelType.GuildCategory,
        permissionOverwrites: perms,
        reason: "Setup GTM",
      });
      console.log(`   📂 ${cat.name}`);

      for (const ch of cat.canais) {
        const tipo =
          ch.type === "voice" ? ChannelType.GuildVoice : ChannelType.GuildText;
        await guild.channels.create({
          name: ch.name,
          type: tipo,
          parent: categoria.id,
          topic: ch.topic || null,
          reason: "Setup GTM",
        });
        console.log(`      ${ch.type === "voice" ? "🔊" : "💬"} ${ch.name}`);
      }
    } catch (e) {
      console.error(`   ❌ ${cat.name}: ${e.message}`);
    }
  }
}

async function enviarEmbeds(guild) {
  console.log("\n📨 Enviando embeds...\n");

  // Regras
  const regras = guild.channels.cache.find((c) => c.name.includes("regras"));
  if (regras) {
    await regras.send({
      embeds: [
        new EmbedBuilder()
          .setTitle("📜 Regras do Servidor")
          .setDescription(
            "**1.** Respeite a hierarquia em todas as situações.\n" +
              "**2.** Não divulgue informações internas.\n" +
              "**3.** Mantenha o profissionalismo.\n" +
              "**4.** Sem spam, flood ou conteúdo impróprio.\n" +
              "**5.** Use os canais corretos.\n" +
              "**6.** Conflitos → cadeia de comando.\n" +
              "**7.** Ausências devem ser registradas.",
          )
          .setColor("#E74C3C")
          .setFooter({ text: "GTM — Grupo Tático de Motos" })
          .setTimestamp(),
      ],
    });
    console.log("   ✅ Regras");
  }

  // Bem-vindos
  const bv = guild.channels.cache.find((c) => c.name.includes("bem-vindos"));
  if (bv) {
    await bv.send({
      embeds: [
        new EmbedBuilder()
          .setTitle("🏍️ Bem-vindo ao GTM")
          .setDescription(
            "Servidor oficial do **Grupo Tático de Motos**\nPolícia Militar — Cidade Rise\n\n" +
              '**"Velocidade com disciplina, precisão com coragem."**\n\n' +
              "📜 Leia as **regras**\n" +
              "📋 Solicite seu **set** no canal indicado\n" +
              "📖 Consulte o **manual** após receber seu cargo",
          )
          .setColor("#F1C40F")
          .setFooter({ text: "GTM — Grupo Tático de Motos" })
          .setTimestamp(),
      ],
    });
    console.log("   ✅ Bem-vindos");
  }

  // Manual
  const manual = guild.channels.cache.find((c) => c.name.includes("manual"));
  if (manual) {
    await manual.send({
      embeds: [
        new EmbedBuilder()
          .setTitle("📖 Manual de Conduta — GTM Rise")
          .setDescription(
            "O GTM é uma unidade especializada da PM da Cidade Rise, " +
              "responsável pelo patrulhamento motorizado.\n\n" +
              "📖 **Manual completo:**\nhttps://feltzer.gitbook.io/manual-de-conduta-gtm-rise/",
          )
          .setColor("#F1C40F")
          .addFields({
            name: "Regras de Ouro",
            value:
              "• Nunca patrulhe sozinho\n" +
              "• 2 motos GTM = 1 unidade\n" +
              "• Respeite a cadeia de comando\n" +
              "• Força progressiva e proporcional\n" +
              "• Miranda após voz de prisão",
          })
          .setFooter({ text: "PM Cidade Rise | GTM" })
          .setTimestamp(),
      ],
    });
    console.log("   ✅ Manual");
  }

  // Hierarquia
  const hierarquia = guild.channels.cache.find((c) =>
    c.name.includes("hierarquia"),
  );
  if (hierarquia) {
    await hierarquia.send({
      embeds: [
        new EmbedBuilder()
          .setTitle("📊 Hierarquia — GTM")
          .setDescription(
            "```\n" +
              "🟡  Comando GTM\n" +
              "🔴  Sub Comando GTM\n" +
              "🟠  Supervisor\n" +
              "🩷  Instrutor\n" +
              "🟢  Operador Sênior\n" +
              "🔵  Operador\n" +
              "⚪  Estagiário\n" +
              "```",
          )
          .setColor("#F1C40F")
          .setFooter({ text: "GTM — Grupo Tático de Motos" })
          .setTimestamp(),
      ],
    });
    console.log("   ✅ Hierarquia");
  }
}

// =====================================================
// EXECUÇÃO
// =====================================================

client.once("ready", async () => {
  console.log("═══════════════════════════════════════════");
  console.log("  🏍️  GTM — Setup do Servidor");
  console.log("═══════════════════════════════════════════");
  console.log(`  Bot: ${client.user.tag}`);

  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.error("\n❌ Servidor não encontrado! Verifique GUILD_ID no .env");
    process.exit(1);
  }
  console.log(`  Servidor: ${guild.name}\n`);

  try {
    await limparCanaisPadrao(guild);
    const cargos = await criarCargos(guild);
    await criarCanais(guild, cargos);
    await enviarEmbeds(guild);

    console.log("\n═══════════════════════════════════════════");
    console.log("  ✅ SETUP CONCLUÍDO!");
    console.log("═══════════════════════════════════════════");
    console.log("\n  1. Arraste os cargos na ordem certa");
    console.log("  2. Atribua cargos aos membros");
    console.log("  3. Pode remover o bot!\n");
  } catch (err) {
    console.error("\n❌ Erro:", err);
  }

  setTimeout(() => {
    client.destroy();
    process.exit(0);
  }, 3000);
});

client.on("error", (err) => console.error("❌", err));

if (!process.env.BOT_TOKEN || process.env.BOT_TOKEN === "COLE_SEU_TOKEN_AQUI") {
  console.error("═══════════════════════════════════════════");
  console.error("  ❌ Configure o TOKEN no arquivo .env");
  console.error("═══════════════════════════════════════════");
  console.error("\n  1. discord.com/developers/applications");
  console.error("  2. Nova app > Bot > Copie TOKEN");
  console.error("  3. Ative Intents (Server Members, Message Content)");
  console.error("  4. OAuth2 > URL Generator > bot + Administrator");
  console.error("  5. Cole TOKEN e GUILD_ID no .env\n");
  process.exit(1);
}

client.login(process.env.BOT_TOKEN);
