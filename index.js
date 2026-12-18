// ╔══════════════════════════════════════════════╗
// ║  jukslare-welcome                             ║
// ║  Discord qarşılama botu                       ║
// ║  Jukslare tərəfindən hazırlanıb               ║
// ║  https://github.com/Jukslare                  ║
// ╚══════════════════════════════════════════════╝
try { process.loadEnvFile(); } catch { /* .env yoxdursa, mühit dəyişənləri işlədilir */ }

const fs = require("node:fs");
const path = require("node:path");
const { Client, GatewayIntentBits: I, Events, ActivityType, SlashCommandBuilder, InteractionContextType, MessageFlags, PermissionFlagsBits: P, ChannelType } = require("discord.js");
const { baslangicYaz, kart, RENG, duymeler, IMZA, GITHUB, VERSIYA } = require("./imza");

if (!process.env.DISCORD_TOKEN) {
  console.error("❌ DISCORD_TOKEN tapılmadı. .env.example faylını .env adı ilə köçür və tokeni yaz.");
  process.exit(1);
}

// GuildMembers "privileged" intentdir: Developer Portal-da Server Members Intent-i aç
const client = new Client({ intents: [I.Guilds, I.GuildMembers] });

// ---------- Ayarlar: sadə JSON fayl ----------
const FAYL = path.join(__dirname, "data", "ayarlar.json");
let ayarlar = {};
try { ayarlar = JSON.parse(fs.readFileSync(FAYL, "utf8")); } catch { /* ilk dəfə: fayl yoxdur */ }
const yaddaSaxla = () => { fs.mkdirSync(path.dirname(FAYL), { recursive: true }); fs.writeFileSync(FAYL, JSON.stringify(ayarlar, null, 2)); };
const DEFAULT_MESAJ = "Xoş gəldin, {uzv}! 🎉\n**{server}** serverinə qoşuldun. Sən bizim **{say}**-ci üzvümüzsən!";

const doldur = (sablon, uzv) => sablon
  .replaceAll("{uzv}", `${uzv}`).replaceAll("{ad}", uzv.user.username)
  .replaceAll("{server}", uzv.guild.name).replaceAll("{say}", uzv.guild.memberCount.toLocaleString("az-AZ"));

function qarsilamaKarti(uzv, a) {
  return kart(RENG.esas)
    .setAuthor({ name: `${uzv.guild.name} · Yeni üzv`, iconURL: uzv.guild.iconURL() ?? undefined })
    .setThumbnail(uzv.user.displayAvatarURL({ size: 256 }))
    .setDescription(doldur(a.mesaj ?? DEFAULT_MESAJ, uzv))
    .addFields({ name: "🎂 Hesab yaranıb", value: `<t:${Math.floor(uzv.user.createdTimestamp / 1000)}:R>`, inline: true }, { name: "👥 Üzv sayı", value: uzv.guild.memberCount.toLocaleString("az-AZ"), inline: true });
}

async function qarsila(uzv) {
  const a = ayarlar[uzv.guild.id];
  if (!a?.kanal) return;
  if (a.rol && !uzv.user.bot) await uzv.roles.add(a.rol, "Avtomatik rol (jukslare-welcome)").catch((e) => console.warn("[ROL]", e.message));
  const kanal = uzv.guild.channels.cache.get(a.kanal);
  if (kanal?.isTextBased()) await kanal.send({ content: `${uzv}`, embeds: [qarsilamaKarti(uzv, a)] }).catch((e) => console.warn("[QARŞILAMA]", e.message));
}

async function sagollas(uzv) {
  const a = ayarlar[uzv.guild.id];
  const kanal = a?.kanal && a.sagollas !== false ? uzv.guild.channels.cache.get(a.kanal) : null;
  if (kanal?.isTextBased()) await kanal.send({ embeds: [kart(RENG.diqqet).setDescription(`👋 **${uzv.user.username}** bizi tərk etdi. İndi **${uzv.guild.memberCount}** nəfərik.`)] }).catch(() => null);
}

const emr = (ad, t, icaze) => { const b = new SlashCommandBuilder().setName(ad).setDescription(t).setContexts(InteractionContextType.Guild); if (icaze) b.setDefaultMemberPermissions(icaze); return b; };
const EMRLER = {
  qarsilama: {
    data: emr("qarsilama", "Qarşılama ayarları", P.ManageGuild)
      .addSubcommand((b) => b.setName("qur").setDescription("Qarşılamanı qur")
        .addChannelOption((o) => o.setName("kanal").setDescription("Hansı kanala yazılsın?").setRequired(true).addChannelTypes(ChannelType.GuildText))
        .addRoleOption((o) => o.setName("rol").setDescription("Yeni gələnlərə veriləcək rol"))
        .addStringOption((o) => o.setName("mesaj").setDescription("{uzv} {ad} {server} {say} işlədə bilərsən").setMaxLength(1000))
        .addBooleanOption((o) => o.setName("sagollas").setDescription("Çıxanlar üçün də mesaj yazılsın? (default: hə)")))
      .addSubcommand((b) => b.setName("sinaq").setDescription("Qarşılama mesajına bax (sənin üçün)"))
      .addSubcommand((b) => b.setName("sondur").setDescription("Qarşılamanı söndür")),
    async icra(i) {
      const alt = i.options.getSubcommand();
      if (alt === "sondur") { delete ayarlar[i.guild.id]; yaddaSaxla(); return i.reply({ embeds: [kart(RENG.diqqet).setDescription("🔕 Qarşılama söndürüldü.")] }); }
      if (alt === "sinaq") {
        const a = ayarlar[i.guild.id];
        if (!a) return i.reply({ embeds: [kart(RENG.xeta).setDescription("❌ Əvvəlcə `/qarsilama qur` et.")], flags: MessageFlags.Ephemeral });
        return i.reply({ embeds: [qarsilamaKarti(i.member, a)], flags: MessageFlags.Ephemeral });
      }
      const kanal = i.options.getChannel("kanal"), rol = i.options.getRole("rol");
      if (!kanal.permissionsFor(i.guild.members.me)?.has([P.SendMessages, P.EmbedLinks])) return i.reply({ embeds: [kart(RENG.xeta).setDescription(`❌ ${kanal} kanalına yazmağa icazəm yoxdur.`)], flags: MessageFlags.Ephemeral });
      if (rol && (rol.managed || rol.position >= i.guild.members.me.roles.highest.position)) return i.reply({ embeds: [kart(RENG.xeta).setDescription("❌ Bu rolu verə bilmirəm. Mənim rolum ondan yuxarıda olmalıdır.")], flags: MessageFlags.Ephemeral });
      ayarlar[i.guild.id] = { kanal: kanal.id, rol: rol?.id ?? null, mesaj: i.options.getString("mesaj")?.replaceAll("\\n", "\n") ?? null, sagollas: i.options.getBoolean("sagollas") ?? true };
      yaddaSaxla();
      return i.reply({ embeds: [kart(RENG.ugur).setTitle("✅ Qarşılama quruldu").addFields({ name: "Kanal", value: `${kanal}`, inline: true }, { name: "Avtomatik rol", value: rol ? `${rol}` : "Yoxdur", inline: true }).setDescription("Necə görünəcəyinə baxmaq üçün: `/qarsilama sinaq`")] });
    }
  },
  haqqinda: {
    data: emr("haqqinda", "Bot və müəllif haqqında"),
    icra: (i) => i.reply({
      embeds: [kart(RENG.esas).setTitle("✦ jukslare-welcome").setThumbnail(i.client.user.displayAvatarURL()).setDescription(`**${IMZA}.**\nAçıq mənbəli qarşılama botu.`).addFields(
        { name: "👤 Müəllif", value: `[Jukslare](${GITHUB})`, inline: true }, { name: "📦 Versiya", value: `v${VERSIYA}`, inline: true }, { name: "📜 Lisenziya", value: "MIT", inline: true })],
      components: [duymeler()]
    })
  }
};

client.once(Events.ClientReady, async (c) => {
  baslangicYaz(c);
  c.user.setActivity("👋 Yeni üzvləri • by Jukslare", { type: ActivityType.Watching });
  await c.application.commands.set(Object.values(EMRLER).map((e) => e.data.toJSON())).then(() => console.log(`  ✔ ${Object.keys(EMRLER).length} əmr qeydiyyatdan keçdi`)).catch((e) => console.error("  ✖ Əmrlər:", e.message));
});
client.on(Events.GuildMemberAdd, qarsila);
client.on(Events.GuildMemberRemove, sagollas);
client.on(Events.InteractionCreate, async (i) => {
  if (!i.isChatInputCommand()) return;
  try { await EMRLER[i.commandName]?.icra(i); } catch (e) { console.error("[XƏTA]", e); }
});

process.on("unhandledRejection", (e) => console.error("[XƏTA]", e));
client.login(process.env.DISCORD_TOKEN);

module.exports = { doldur }; // sınaq üçün
