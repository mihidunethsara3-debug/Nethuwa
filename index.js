import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { cmds } from './commands.js';

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('auth');
  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false
  });if (!sock.authState.creds.registered) {
  const code = await sock.requestPairingCode("94773394720");
  console.log("PAIRING CODE: " + code);
  }
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', (u) => {
    const { connection, lastDisconnect, qr } = u;
    if (qr) qrcode.generate(qr, { small: true });
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Reconnecting...', shouldReconnect);
      if (shouldReconnect) start();
    } else if (connection === 'open') {
      console.log('Nethuwa MD Connected!');
    }
  });
  sock.ev.on('messages.upsert', async (m) => {
    const msg = m.messages[0];
    if (!msg.message || msg.key.fromMe) return;
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';
    const from = msg.key.remoteJid;
    if (!text.startsWith('.')) return;
    const command = text.slice(1).split(' ')[0].toLowerCase();
    const args = text.slice(1).split(' ').slice(1);
    if (cmds[command]) {
      try { await cmds[command](sock, msg, args, from); }
      catch (e) { console.log(e); }
    }
  });
}
start();
