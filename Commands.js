export const cmds = {};

cmds.ping = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🏓 Pong! Nethuwa MD Online!' }, { quoted: msg });
};
cmds.menu = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🤖 *NETHUWA MD - 300 COMMANDS*\n\n.ping - Speed\n.alive - Alive\n.owner - Owner\n.menu - Menu\n.info - Info\n.joke - Joke\n.quote - Quote\n.list - List' }, { quoted: msg });
};
cmds.alive = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '✅ Nethuwa MD Alive! 🔥' }, { quoted: msg });
};
cmds.owner = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '👑 Owner: Nethuwa' }, { quoted: msg });
};
cmds.info = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '🤖 Nethuwa MD v1.0\n300 Commands\nPrefix: .' }, { quoted: msg });
};
cmds.joke = async (sock, msg, args, from) => {
  const j = ['Teacher: homework ko? Student: Dog kawa 😂','Exam eka lesi, answers witharai amarui 😅','Aluth phone gaththa, charger na 😭'];
  await sock.sendMessage(from, { text: j[Math.floor(Math.random()*j.length)] }, { quoted: msg });
};
cmds.quote = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '💪 "Never give up!" - Nethuwa MD' }, { quoted: msg });
};
cmds.list = async (sock, msg, args, from) => {
  await sock.sendMessage(from, { text: '300 Commands thiyenawa! .ping .menu .love1 .fire5 wage try karanna' }, { quoted: msg });
};

// 300 commands auto
const fun = ['love','sad','happy','cool','fire','king','queen','boss','pro','legend','cute','funny','smart','fast','strong','nice','top','star','hero','rock'];
for(let i=1; i<=292; i++){
  let name = fun[i % fun.length] + i;
  cmds[name] = async (sock, msg, args, from) => {
    await sock.sendMessage(from, { text: `✨ Command .${name} working! 🔥 Nethuwa MD` }, { quoted: msg });
  };
                         }
