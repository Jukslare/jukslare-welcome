<p align="center">
  <img src="banner.svg" width="100%" alt="jukslare-welcome: Discord qarşılama botu">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="discord.js v14">
  <img src="https://img.shields.io/badge/Node.js-22.13+-3fb950?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 22.13+">
  <img src="https://img.shields.io/badge/lisenziya-MIT-7f5af0?style=for-the-badge" alt="MIT lisenziyası">
  <img src="https://img.shields.io/badge/by-Jukslare-ff7ad9?style=for-the-badge&logo=github&logoColor=white" alt="by Jukslare">
</p>

<h3 align="center">Discord qarşılama botu</h3>
<p align="center">Serverə gələn hər kəsi gözəl kartla salamlayır, avtomatik rol verir, çıxanlarla sağollaşır.</p>

## ✨ Xüsusiyyətlər

- 👋 **Qarşılama kartı:** avatar, hesabın yaşı və neçənci üzv olduğu
- 🎭 **Avtomatik rol:** yeni gələnə istədiyin rol verilir
- ✏️ **Öz mesajın:** `{uzv}` `{ad}` `{server}` `{say}` işlət
- 🚪 **Sağollaşma:** çıxan üzv üçün də mesaj (istəsən söndür)
- 👀 **Sınaq:** mesajın necə görünəcəyinə əvvəlcədən bax

## 📋 Əmrlər

| Əmr | Nə edir |
|---|---|
| `/qarsilama qur` | Kanal, rol və mesajı seç |
| `/qarsilama sinaq` | Mesaja bax (ancaq sən görürsən) |
| `/qarsilama sondur` | Qarşılamanı söndür |
| `/haqqinda` | Bot və müəllif haqqında |

## 🚀 Qurulum

**Lazımdır:** [Node.js](https://nodejs.org) 22.13 və ya daha yeni.

1. [Discord Developer Portal](https://discord.com/developers/applications)-da tətbiq yarat, **Bot** bölməsindən tokeni götür.
2. **Bot → Privileged Gateway Intents:** **Server Members Intent**: yeni üzvləri görmək üçün lazımdır.
3. Botu serverə dəvət et. İcazələr: Manage Roles, View Channels, Send Messages, Embed Links.
4. Qur və işə sal:

```bash
git clone https://github.com/Jukslare/jukslare-welcome.git
cd jukslare-welcome
npm install
cp .env.example .env   # sonra .env-də tokeni yaz
npm start
```

> [!NOTE]
> Avtomatik rol üçün botun rolu verəcəyi roldan yuxarıda olmalıdır.

> [!WARNING]
> `.env` faylını heç vaxt GitHub-a yükləmə. Token kiminsə əlinə keçsə, Developer Portal-da dərhal **Reset Token** et.

## 📜 Lisenziya

Bu layihə [MIT lisenziyası](LICENSE) ilə paylaşılır. © 2026 [Jukslare](https://github.com/Jukslare)

İstifadə olunan kitabxanalar öz lisenziyaları ilə gəlir və bu repoda saxlanmır (`npm install` ilə yüklənir):

| Kitabxana | Lisenziya |
|---|---|
| [discord.js](https://github.com/discordjs/discord.js) və @discordjs/* | Apache-2.0 |
| @sapphire/*, discord-api-types, undici, ws, lodash və digər köməkçilər | MIT |
| tslib | 0BSD |
| Nunito və JetBrains Mono şriftləri (banner.svg) | SIL Open Font License 1.1 |

---

<p align="center">
  <b>✦ Jukslare tərəfindən hazırlanıb ✦</b><br>
  <a href="https://github.com/Jukslare">github.com/Jukslare</a> · Bəyəndinsə, ⭐ qoymağı unutma!
</p>
