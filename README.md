# STICKERKU WhatsApp Sticker Bot

Separate Node.js service for accepting WEBP image sticker uploads and sending real WhatsApp sticker messages through Baileys.

## Requirements and install

Use Node.js 18+. Use a dedicated WhatsApp number for the bot, not your personal number.

```bash
npm install
cp .env.example .env
npm start
```

In a second terminal run `npm run start:bot` and scan the displayed QR using the dedicated bot account. Baileys credentials are stored in `auth/`; keep them private and persistent. The Express upload API runs on `PORT` (default 3000). The bot connects to that local API.

## Deploy to Railway

1. Create a Railway project from this `sticker-bot` folder.
2. Set the start command to `node server.js & node bot.js` so both API and bot processes run.
3. Configure a persistent volume for this project directory so `auth/`, `uploads/`, and `data.json` survive restarts.
4. Set the environment variable `PORT` to the Railway-provided port if required.
5. Deploy and copy the public HTTPS URL.
6. On the static website, open Owner Settings using default PIN `20091209`; set Backend URL to the Railway URL and Bot Number to the dedicated bot number.

## Commands

- `MENU` or `HALO`: Indonesian welcome and instructions.
- `STK-1234`: retrieves and sends the WEBP as a real sticker message.
- `KIRIM`: asks the user to send their code first.

The server validates code shape, MIME type, and upload size. The bot sends with Baileys `{ sticker: stickerBuffer }`, never image/video/document.

## Important

WhatsApp native stickers are static WEBP images. The bot intentionally accepts only WEBP and sends only native sticker messages. A video/audio WEBM file cannot be sent as a native sticker with an audio track. Baileys is an unofficial WhatsApp Web integration and may break or be restricted by WhatsApp; review terms and use at your own risk. Never publish the `auth/` directory.
