// Envia templates/modelos de uso em cada canal que precisa
require("dotenv").config();
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// =====================================================
// TEMPLATES POR CANAL
// =====================================================
const TEMPLATES = [
  {
    canal: "pedir-set",
    embed: new EmbedBuilder()
      .setTitle("📋 Como pedir SET")
      .setDescription("Copie o modelo abaixo e preencha com seus dados:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Nome: \n" +
          "ID (Passaporte): \n" +
          "Patente: \n" +
          "Recrutador: \n" +
          "```",
      })
      .setColor("#9B59B6")
      .setFooter({ text: "Aguarde o comando dar seu cargo." }),
  },
  {
    canal: "solicitar-up",
    embed: new EmbedBuilder()
      .setTitle("📝 Como solicitar UP (Promoção)")
      .setDescription("Copie o modelo abaixo e preencha:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Nome: \n" +
          "ID (Passaporte): \n" +
          "Patente Atual: \n" +
          "Patente Solicitada: \n" +
          "Tempo na patente atual: \n" +
          "Motivo/Justificativa: \n" +
          "```",
      })
      .setColor("#2ECC71")
      .setFooter({ text: "Aguarde a análise do comando." }),
  },
  {
    canal: "registrar-aus",
    embed: new EmbedBuilder()
      .setTitle("🔴 Como registrar ausência")
      .setDescription("Copie o modelo abaixo e preencha:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Nome: \n" +
          "ID (Passaporte): \n" +
          "Patente: \n" +
          "Período de ausência: \n" +
          "Motivo: \n" +
          "```",
      })
      .setColor("#E74C3C")
      .setFooter({ text: "Informe com antecedência sempre que possível." }),
  },
  {
    canal: "relat",
    embed: new EmbedBuilder()
      .setTitle("📄 Como fazer um relatório")
      .setDescription("Após cada patrulha ou operação, registre aqui:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Nome: \n" +
          "Patente: \n" +
          "Data: \n" +
          "Horário (início - fim): \n" +
          "Parceiro(s): \n" +
          "Resumo da operação: \n" +
          "Ocorrências: \n" +
          "Observações: \n" +
          "```",
      })
      .setColor("#3498DB")
      .setFooter({ text: "Relatórios são obrigatórios após cada patrulha." }),
  },
  {
    canal: "patrulhamento",
    embed: new EmbedBuilder()
      .setTitle("🚔 Registro de Patrulhamento")
      .setDescription("Registre o início e fim das patrulhas:")
      .addFields(
        {
          name: "▶️ Início de Patrulha",
          value:
            "```\n" +
            "Nome: \n" +
            "Patente: \n" +
            "Parceiro(s): \n" +
            "Horário: \n" +
            "Região: \n" +
            "```",
        },
        {
          name: "⏹️ Fim de Patrulha",
          value:
            "```\n" +
            "Nome: \n" +
            "Horário de encerramento: \n" +
            "Ocorrências: Sim / Não\n" +
            "```",
        },
      )
      .setColor("#3498DB")
      .setFooter({ text: "Nunca patrulhe sozinho — sempre em dupla ou mais." }),
  },
  {
    canal: "ocorr",
    embed: new EmbedBuilder()
      .setTitle("🚨 Registro de Ocorrência")
      .setDescription("Registre ocorrências durante o serviço:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Nome: \n" +
          "Patente: \n" +
          "Data/Horário: \n" +
          "Local: \n" +
          "Tipo (perseguição, abordagem, prisão, etc): \n" +
          "Envolvidos: \n" +
          "Descrição: \n" +
          "Resultado: \n" +
          "```",
      })
      .setColor("#E74C3C")
      .setFooter({ text: "Seja objetivo e detalhado." }),
  },
  {
    canal: "treinamento",
    embed: new EmbedBuilder()
      .setTitle("🎓 Agendamento de Treinamento")
      .setDescription("Para agendar ou registrar um treinamento:")
      .addFields(
        {
          name: "📅 Agendar",
          value:
            "```\n" +
            "Instrutor: \n" +
            "Data/Horário: \n" +
            "Tipo (prático/teórico): \n" +
            "Tema: \n" +
            "Vagas: \n" +
            "```",
        },
        {
          name: "✅ Registro pós-treino",
          value:
            "```\n" +
            "Instrutor: \n" +
            "Participantes: \n" +
            "Tema abordado: \n" +
            "Aprovados: \n" +
            "Observações: \n" +
            "```",
        },
      )
      .setColor("#E91E63")
      .setFooter({ text: "Apenas Supervisor/Instrutor." }),
  },
  {
    canal: "avalia",
    embed: new EmbedBuilder()
      .setTitle("📝 Avaliações")
      .setDescription("Modelo para registrar avaliações:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Avaliador: \n" +
          "Avaliado: \n" +
          "Patente do avaliado: \n" +
          "Tipo (teórica/prática): \n" +
          "Nota/Resultado: Aprovado / Reprovado\n" +
          "Observações: \n" +
          "```",
      })
      .setColor("#E91E63")
      .setFooter({ text: "Apenas Supervisor/Instrutor." }),
  },
  {
    canal: "sugest",
    embed: new EmbedBuilder()
      .setTitle("💡 Sugestões")
      .setDescription("Tem uma ideia para melhorar a unidade? Envie aqui:")
      .addFields({
        name: "📝 Modelo",
        value: "```\n" + "Nome: \n" + "Patente: \n" + "Sugestão: \n" + "```",
      })
      .setColor("#F39C12")
      .setFooter({ text: "Todas as sugestões serão analisadas pelo comando." }),
  },
  {
    canal: "alinhamento",
    embed: new EmbedBuilder()
      .setTitle("📝 Alinhamento")
      .setDescription("Modelo para registro de alinhamentos internos:")
      .addFields({
        name: "📝 Modelo",
        value:
          "```\n" +
          "Data: \n" +
          "Participantes: \n" +
          "Pauta: \n" +
          "Decisões tomadas: \n" +
          "Pendências: \n" +
          "```",
      })
      .setColor("#E74C3C")
      .setFooter({ text: "Uso exclusivo do comando." }),
  },
];

// =====================================================
// EXECUÇÃO
// =====================================================

client.once("ready", async () => {
  console.log(`🤖 Bot: ${client.user.tag}`);
  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.error("❌ Servidor não encontrado!");
    process.exit(1);
  }

  console.log(`🏠 Servidor: ${guild.name}\n`);
  console.log("📨 Enviando templates...\n");

  let enviados = 0;
  for (const t of TEMPLATES) {
    // Busca canal que contenha o texto
    const canal = guild.channels.cache.find(
      (c) => c.isTextBased() && c.name.includes(t.canal),
    );

    if (canal) {
      try {
        await canal.send({ embeds: [t.embed] });
        console.log(`   ✅ #${canal.name}`);
        enviados++;
      } catch (e) {
        console.error(`   ❌ #${canal.name}: ${e.message}`);
      }
    } else {
      console.log(`   ⚠️  Canal "${t.canal}" não encontrado`);
    }
  }

  console.log(`\n✅ ${enviados} templates enviados!`);
  setTimeout(() => {
    client.destroy();
    process.exit(0);
  }, 2000);
});

client.login(process.env.BOT_TOKEN);
