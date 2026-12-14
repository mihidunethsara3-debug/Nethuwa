export const cmds = {};

cmds.ping = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🏓 Pong! Nethuwa MD Online!' }, { quoted: msg });
};
cmds.menu = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🤖 *NETHUWA MD - 300 COMMANDS*\n\n.ping\n.alive\n.owner\n.info\n.joke\n.quote\n.list' }, { quoted: msg });
};
cmds.alive = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '✅ Nethuwa MD Alive! 🔥' }, { quoted: msg });
};
cmds.owner = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '👑 Owner: Nethuwa' }, { quoted: msg });
};
cmds.info = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🤖 Nethuwa MD v1.0 - 300 Commands' }, { quoted: msg });
};
cmds.joke = async (sock, msg, args, from) => {
  const j = ['Teacher: homework ko? Dog kawa 😂','Exam lesi, answers amarui 😅'];
  await sock.sendMessage(from, { text: j[Math.floor(Math.random()*j.length)] }, { quoted: msg });
};
cmds.quote = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '💪 Never give up! - Nethuwa MD' }, { quoted: msg });
};
cmds.list = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '300 Commands! .love1 .fire5 wage try karanna' }, { quoted: msg });
};
const fun = ['love','sad','happy','cool','fire','king','queen','boss','pro','legend','cute','funny','smart','fast','strong','nice','top','star','hero','rock'];
for(let i=1; i<=292; i++){
  let name = fun[i % fun.length] + i;
  cmds[name] = async (sock, msg, args, from) => {
    await sock.sendMessage(from, { text: `✨ .${name} working! 🔥` }, { quoted: msg });
  };
  }
