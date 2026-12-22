const INTRO=`
<h2>What is NOPA?</h2>
<p><b>NOPA</b> is a Web3 identity and proof project. Its idea is simple but powerful: in Web3, one person does not live in one place. The same human may hold a wallet on Ethereum, trade on an exchange, build on GitHub, talk on Discord and Telegram, post on X, create on YouTube, and work every day with AI tools. Each of those places knows a small piece of that person, but no single place shows the whole picture. NOPA brings those pieces together into one identity passport, with one clear <b>Identity Score</b> that grows every time you prove something real about yourself.</p>
<p>Think of NOPA like a passport for the internet of value. A normal passport proves who you are to a country. A NOPA passport proves who you are to Web3: that you are a real person, that your accounts belong to you, that your wallet is active across chains, and that your history as a builder, trader, creator or community member is genuine. Instead of starting from zero on every new app, campaign or community, you carry your proofs with you.</p>
<h2>Why Web3 needs identity and proof</h2>
<p>Web3 was built to be open and permissionless. Anyone can create a wallet in seconds, and that freedom is beautiful. But the same freedom creates a hard problem: bots, fake accounts and Sybil attacks. When a project gives rewards, runs an airdrop, opens a whitelist or asks a community to vote, it must somehow know whether one hundred accounts are one hundred humans or one person with one hundred wallets. Without identity and proof, rewards go to farmers, votes get manipulated, and real users lose.</p>
<p>This is why proof systems matter. Projects in this space have shown different parts of the answer. Proof-of-personhood systems collect stamps from many sources and turn them into a uniqueness score. Zero-knowledge proof systems let a user prove a fact from a private account — for example, that an exchange account exists or that a balance is above a level — without exposing the whole account. NOPA is inspired by both directions: many proof stamps, one score, and privacy-respecting verification as the long-term goal.</p>
<p>NOPA does not ask you to give away your keys, your seed phrase or your passwords. That rule is absolute. A real identity system should prove facts about you without taking control of your assets or your accounts. Your wallet stays yours. Your exchange account stays yours. NOPA only records that a proof was completed, and turns that proof into score, level and badges that other people and projects can understand at a glance.</p>
<h2>How the NOPA Identity Score works</h2>
<p>Your NOPA Identity Score runs from <b>0 to 1000</b>. Every proof you complete adds points. A wallet proof on a major chain is worth more than a small social stamp, because controlling a real wallet is a stronger signal. An exchange account proof shows you are an active market participant. A GitHub proof shows you build. An X, Discord or Telegram proof shows you are part of a community. An AI account proof shows you work with the newest tools. Together, these signals describe a real, active, multi-sided Web3 human.</p>
<p>As your score grows, your level grows with it. You begin as a <b>Newcomer</b>. With your first proofs you become a <b>Verified Human</b>, then a <b>Web3 Citizen</b>, a <b>Proof Master</b>, an <b>Identity Elite</b>, and finally a <b>NOPA Legend</b>. Badges mark the milestones on the way: your first proof, five proofs, score thresholds, and proving yourself across every category. The score page shows your gauge, your progress to the next level, your category breakdown and your badges, so you always know exactly what to prove next.</p>
<h2>The five proof categories</h2>
<h3>1. Exchange proofs</h3>
<p>Exchange accounts are where much of Web3 activity begins. Proving accounts on major exchanges such as Binance, Bybit, OKX, Coinbase and KuCoin shows that you are a real market participant with a verified presence. In the future, privacy-preserving proofs can confirm account facts without revealing balances or trading history. Today, NOPA records these as proof stamps that build your score.</p>
<h3>2. Wallet and multi-chain proofs</h3>
<p>Your wallet is your Web3 home address, but most users now live on many chains at once. NOPA supports wallet proofs across Ethereum, Base, BNB Chain, Polygon, Arbitrum and Solana, plus onchain names such as ENS. Connecting your wallet reads your real public address — nothing more. Each chain you prove shows that your identity is active across the multi-chain world, not locked to a single network.</p>
<h3>3. Social proofs</h3>
<p>Identity is also reputation. Your X account, your GitHub profile, your Discord and Telegram presence and your YouTube channel all say something about who you are: builder, creator, community member, educator. Social proofs connect that public reputation to your NOPA passport, so a project or community can see a real person behind a wallet address.</p>
<h3>4. AI proofs</h3>
<p>The newest part of digital identity is AI. People now work daily with AI assistants, build with AI tools and even run AI agents that act on their behalf. NOPA includes AI account proofs and AI agent activity as their own category, because the identity of the future will include both the human and the agents that human controls. Proving your AI presence today prepares your passport for that future.</p>
<h3>5. Other proofs</h3>
<p>Finally, NOPA keeps an open category for everything else that proves personhood and presence: a verified email, a Gitcoin Passport, a Primus-style proof, or ownership of your own domain and website. Identity is bigger than any single platform, so NOPA is designed to keep adding proof types as the ecosystem grows.</p>
<h2>What NOPA is for</h2>
<p>A strong identity score is useful everywhere trust matters. Communities can welcome proven humans and keep out bots. Campaigns and airdrops can reward real users instead of Sybil farms. DAOs can give more weight to verified members. Builders can show their GitHub and social reputation next to their wallet. Creators can carry their audience proof from platform to platform. And ordinary users gain something simple and valuable: a single page that says, clearly, <b>this is me, and here is my proof</b>.</p>
<p>NOPA is built for the people who are usually left out of Web3 design: mobile-first users, builders from emerging countries, and small creators whose reputation is real but scattered across ten apps. A phone, a wallet and a few accounts should be enough to build a strong identity. That is the NOPA promise — your proofs, your score, your passport, in your pocket.</p>
<h2>Honest about version one</h2>
<p>NOPA version one is a working demo of this vision, and it is honest about what it is. Your score, profile and proof stamps are saved locally in your browser on this device. Connecting a wallet reads your real public address through your wallet app. Other proofs are recorded as local stamps until real verification APIs and privacy-preserving proof technology are connected. NOPA does not claim official partnerships, does not invent numbers, and never asks for a seed phrase, private key or password. Real proof, honestly labelled, is the foundation everything else will be built on.</p>
<h2>Start building your passport</h2>
<p>Getting started takes a minute. Open the <b>⋮ menu</b> at the top of this page. Go to <b>Identity</b> and connect your wallet. Go to <b>Proofs</b> and verify your first stamps — an exchange, a chain, a social account. Watch your gauge rise on the <b>Score</b> page, unlock your first badges, and set your name on the <b>Profile</b> page. Then copy your score card and share it. Welcome to NOPA — prove who you are, and let your identity work for you everywhere in Web3.</p>`;
document.getElementById("introArticle").innerHTML=INTRO;
const PAGES=[["home","home","Home","Introduction"],["identity","id","Identity","Wallet & passport"],["proofs","shield","Proofs","Stamps • verify & earn"],["score","gauge","Score","Level & badges"],["login","lock","Login","Sign up / connect"],["profile","user","Profile","Your NOPA profile"],["settings","sliders","Settings","Social accounts"],["help","chat","Help","Live chat AI"],["about","info","About","What is NOPA"],["projects","grid","Our Other Projects","7 live websites by Novelp99"]];
const MENU_SECTIONS=[["Passport",["home","identity","proofs","score"]],["Account",["login","profile","settings"]],["Support",["help","about"]],["Our Other Projects",["projects"]]];
const NAVICONS={
home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9v11h13V9"/><path d="M9.5 20v-6h5v6"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 17c.6-1.6 4.8-1.6 5.4 0"/><path d="M14 9.5h4.5M14 13h4.5"/>',
shield:'<path d="M12 3l7 2.6v5.6c0 4.6-3 7.7-7 9.3-4-1.6-7-4.7-7-9.3V5.6Z"/><path d="m9 11.8 2.2 2.2L15.4 9.6"/>',
gauge:'<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4.2-4.6"/><circle cx="12" cy="15" r="1.4"/><path d="M3 19h18"/>',
lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.2" r="1.5"/>',
user:'<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c1.2-3.6 13.8-3.6 15 0"/>',
sliders:'<path d="M4 7h9M17.5 7H20M4 12h3.5M12 12h8M4 17h11M19.5 17H20"/><circle cx="15.2" cy="7" r="2.1"/><circle cx="9.7" cy="12" r="2.1"/><circle cx="17.2" cy="17" r="2.1"/>',
chat:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 10.5h7M8.5 14h4.5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".6" fill="currentColor"/>',
grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>'};
const navIcon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVICONS[k]||""}</svg>`;
const CATS=["All","Exchange","Wallet","Social","AI","Other"];
const PROOFS=[
["binance","Exchange","","Binance Account",50,"Exchange account proof"],["bybit","Exchange","","Bybit Account",40,"Exchange account proof"],
["okx","Exchange","","OKX Account",40,"Exchange account proof"],["coinbase","Exchange","","Coinbase Account",40,"Exchange account proof"],
["kucoin","Exchange","","KuCoin Account",30,"Exchange account proof"],
["eth","Wallet","","Ethereum Wallet",60,"Mainnet wallet proof"],["base","Wallet","","Base Wallet",50,"Base network proof"],
["bnb","Wallet","","BNB Chain Wallet",40,"BNB Chain proof"],["polygon","Wallet","","Polygon Wallet",40,"Polygon proof"],
["arbitrum","Wallet","","Arbitrum Wallet",40,"Arbitrum proof"],["solana","Wallet","","Solana Wallet",40,"Solana proof"],
["ens","Wallet","","ENS / Name",30,"Onchain name proof"],
["x","Social","","X (Twitter)",50,"Social identity proof"],["github","Social","","GitHub",50,"Builder proof"],
["discord","Social","","Discord",40,"Community proof"],["telegram","Social","","Telegram",40,"Community proof"],
["youtube","Social","","YouTube",30,"Creator proof"],
["chatgpt","AI","","ChatGPT / OpenAI",40,"AI account proof"],["gemini","AI","","Google Gemini",30,"AI account proof"],
["claude","AI","","Claude AI",30,"AI account proof"],["agent","AI","","AI Agent Activity",40,"Agent proof"],
["email","Other","","Email Verified",30,"Contact proof"],["passport","Other","","Gitcoin Passport",50,"Personhood proof"],
["primus","Other","","Primus Proof",50,"zkTLS-style proof"],["domain","Other","","Own Domain / Site",30,"Web proof"]
].map(a=>({id:a[0],cat:a[1],ico:a[2],name:a[3],pts:a[4],desc:a[5]}));
const URLS={"binance": "https://www.binance.com", "bybit": "https://www.bybit.com", "okx": "https://www.okx.com", "coinbase": "https://www.coinbase.com", "kucoin": "https://www.kucoin.com", "x": "https://x.com", "github": "https://github.com/login", "discord": "https://discord.com/login", "telegram": "https://web.telegram.org", "youtube": "https://www.youtube.com", "chatgpt": "https://chatgpt.com", "gemini": "https://gemini.google.com", "claude": "https://claude.ai", "agent": "https://platform.openai.com", "email": "https://mail.google.com", "passport": "https://passport.gitcoin.co", "primus": "https://app.primuslabs.xyz", "domain": "https://dash.cloudflare.com"};
const CHAINS={"eth": "0x1", "base": "0x2105", "bnb": "0x38", "polygon": "0x89", "arbitrum": "0xa4b1", "ens": "0x1"};
PROOFS.forEach(p=>{p.url=URLS[p.id]||null;p.chain=CHAINS[p.id]||null});
/* Brand logo marks (inline SVG) — proof cards e emoji na, prottekta nijer logo */
const LOGOS={
binance:`<rect width="48" height="48" fill="#12161c"/><g fill="#F0B90B"><polygon points="24,5 29,10 24,15 19,10"/><polygon points="24,33 29,38 24,43 19,38"/><polygon points="5,24 10,19 15,24 10,29"/><polygon points="33,24 38,19 43,24 38,29"/><polygon points="24,16 32,24 24,32 16,24"/></g>`,
bybit:`<rect width="48" height="48" fill="#17181e"/><text x="7" y="34" font-family="Arial,Helvetica,sans-serif" font-size="26" font-weight="900" font-style="italic" fill="#fff">by</text><rect x="33" y="12" width="5" height="24" rx="2" fill="#F7A600" transform="rotate(18 35 24)"/>`,
okx:`<rect width="48" height="48" fill="#000"/><g fill="#fff"><rect x="8" y="8" width="9" height="9"/><rect x="8" y="20" width="9" height="9"/><rect x="8" y="32" width="9" height="9"/><rect x="20" y="20" width="9" height="9"/><rect x="32" y="8" width="9" height="9"/><rect x="32" y="32" width="9" height="9"/></g>`,
coinbase:`<rect width="48" height="48" fill="#0052FF"/><circle cx="24" cy="24" r="14" fill="#fff"/><rect x="24" y="20" width="15" height="8" fill="#0052FF"/>`,
kucoin:`<rect width="48" height="48" fill="#24AE8F"/><polygon points="14,9 21,9 21,20 32,9 40,9 27,23 40,39 31,39 21,28 21,39 14,39" fill="#fff"/>`,
eth:`<rect width="48" height="48" fill="#3c3c4d"/><polygon points="24,5 35,24 24,31 13,24" fill="#8a92b2"/><polygon points="24,5 35,24 24,19" fill="#c9cede"/><polygon points="13,27 24,34 35,27 24,44" fill="#627eea"/>`,
base:`<rect width="48" height="48" fill="#0052FF"/><circle cx="24" cy="24" r="15" fill="#fff"/><rect x="9" y="20.5" width="30" height="7" fill="#0052FF"/>`,
bnb:`<rect width="48" height="48" fill="#F0B90B"/><g fill="#12161c"><polygon points="24,10 29,15 24,20 19,15"/><polygon points="24,28 29,33 24,38 19,33"/><polygon points="10,24 15,19 20,24 15,29"/><polygon points="28,24 33,19 38,24 33,29"/><circle cx="24" cy="24" r="3.4"/></g>`,
polygon:`<rect width="48" height="48" fill="#8247E5"/><polygon points="24,7 39,15 39,33 24,41 9,33 9,15" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><polygon points="17,30 17,19 24,25 31,19 31,30" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`,
arbitrum:`<rect width="48" height="48" fill="#213147"/><polygon points="24,7 41,39 32,39 24,22 16,39 7,39" fill="#28A0F0"/><polygon points="24,22 29,32 19,32" fill="#fff"/>`,
solana:`<rect width="48" height="48" fill="#000"/><defs><linearGradient id="solg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00FFA3"/><stop offset="1" stop-color="#DC1FFF"/></linearGradient></defs><g fill="url(#solg)"><polygon points="14,11 38,11 34,17 10,17"/><polygon points="14,21 38,21 34,27 10,27"/><polygon points="14,31 38,31 34,37 10,37"/></g>`,
ens:`<defs><linearGradient id="ensg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5298FF"/><stop offset="1" stop-color="#A457FF"/></linearGradient></defs><rect width="48" height="48" fill="url(#ensg)"/><text x="24" y="30" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="900" fill="#fff">ENS</text>`,
x:`<rect width="48" height="48" fill="#000"/><polygon points="10,8 17,8 24,18 32,8 39,8 28,22 40,40 33,40 25,29 16,40 9,40 21,25" fill="#fff"/>`,
github:`<rect width="48" height="48" fill="#24292f"/><g fill="#fff"><polygon points="15,8 20,13 13,15"/><polygon points="33,8 28,13 35,15"/><circle cx="24" cy="22" r="12"/><rect x="19" y="30" width="10" height="11" rx="4"/></g><circle cx="19.5" cy="21" r="2" fill="#24292f"/><circle cx="28.5" cy="21" r="2" fill="#24292f"/>`,
discord:`<rect width="48" height="48" fill="#5865F2"/><path d="M13 14 Q24 9 35 14 L38 33 Q33 37 29 37 L27 34 Q24 35 21 34 L19 37 Q15 37 10 33 Z" fill="#fff"/><circle cx="18.5" cy="25" r="2.6" fill="#5865F2"/><circle cx="29.5" cy="25" r="2.6" fill="#5865F2"/>`,
telegram:`<rect width="48" height="48" fill="#229ED9"/><polygon points="40,9 9,21 19,25 22,37 28,29 37,36" fill="#fff"/><polygon points="19,25 40,9 23,31 22,37" fill="#cfe9f7"/>`,
youtube:`<rect width="48" height="48" fill="#0f0f0f"/><rect x="5" y="12" width="38" height="24" rx="7" fill="#FF0000"/><polygon points="20,18 32,24 20,30" fill="#fff"/>`,
chatgpt:`<rect width="48" height="48" fill="#10A37F"/><g fill="none" stroke="#fff" stroke-width="3.6"><rect x="18" y="9" width="12" height="20" rx="6"/><rect x="18" y="9" width="12" height="20" rx="6" transform="rotate(60 24 24)"/><rect x="18" y="9" width="12" height="20" rx="6" transform="rotate(120 24 24)"/></g>`,
gemini:`<rect width="48" height="48" fill="#14172e"/><defs><linearGradient id="gemg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4285F4"/><stop offset=".55" stop-color="#9B72CB"/><stop offset="1" stop-color="#D96570"/></linearGradient></defs><path d="M24 5 Q27 19 43 24 Q27 29 24 43 Q21 29 5 24 Q21 19 24 5Z" fill="url(#gemg)"/>`,
claude:`<rect width="48" height="48" fill="#F5EFE6"/><g stroke="#D97757" stroke-width="4.4" stroke-linecap="round"><line x1="24" y1="24" x2="24" y2="8"/><line x1="24" y1="24" x2="38" y2="16"/><line x1="24" y1="24" x2="40" y2="30"/><line x1="24" y1="24" x2="30" y2="40"/><line x1="24" y1="24" x2="16" y2="39"/><line x1="24" y1="24" x2="8" y2="29"/><line x1="24" y1="24" x2="11" y2="14"/></g>`,
agent:`<defs><linearGradient id="agg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs><rect width="48" height="48" fill="url(#agg)"/><line x1="24" y1="8" x2="24" y2="15" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="7" r="3" fill="#fff"/><rect x="11" y="15" width="26" height="21" rx="7" fill="#fff"/><circle cx="19" cy="25" r="2.8" fill="#6d28d9"/><circle cx="29" cy="25" r="2.8" fill="#6d28d9"/><rect x="19" y="31" width="10" height="2.6" rx="1.3" fill="#6d28d9"/>`,
email:`<rect width="48" height="48" fill="#fff"/><rect x="7" y="13" width="34" height="23" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><polygon points="7,14 24,28 41,14 41,20 24,33 7,20" fill="#EA4335"/><rect x="7" y="13" width="4" height="23" fill="#4285F4"/><rect x="37" y="13" width="4" height="23" fill="#34A853"/><rect x="7" y="33" width="34" height="3" fill="#FBBC04"/>`,
passport:`<rect width="48" height="48" fill="#0e0333"/><path d="M24 6 L38 11 V24 Q38 36 24 42 Q10 36 10 24 V11 Z" fill="#02E2AC"/><text x="24" y="31" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="900" fill="#0e0333">G</text>`,
primus:`<rect width="48" height="48" fill="#FD4C00"/><path d="M24 6 L38 11 V24 Q38 36 24 42 Q10 36 10 24 V11 Z" fill="#fff"/><text x="24" y="32" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="900" fill="#FD4C00">P</text>`,
domain:`<rect width="48" height="48" fill="#0284c7"/><g fill="none" stroke="#fff" stroke-width="2.8"><circle cx="24" cy="24" r="15"/><ellipse cx="24" cy="24" rx="7" ry="15"/><line x1="9" y1="24" x2="39" y2="24"/><path d="M12 15 Q24 20 36 15"/><path d="M12 33 Q24 28 36 33"/></g>`
};
let logoUid=0;function logo(p,cls){const u=++logoUid;const svg=(LOGOS[p.id]||"").replace(/id="([a-z]+)"/g,`id="$1${u}"`).replace(/url\(#([a-z]+)\)/g,`url(#$1${u})`);return `<span class="brandlogo ${cls||""}" role="img" aria-label="${p.name} logo"><svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg></span>`}
const CATLOGO={
Exchange:`<rect width="48" height="48" fill="#1e293b"/><g fill="none" stroke="#F0B90B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17 H34"/><polygon points="29,10 38,17 29,24" fill="#F0B90B" stroke="none"/><path d="M38 32 H14"/><polygon points="19,25 10,32 19,39" fill="#F0B90B" stroke="none"/></g>`,
Wallet:`<rect width="48" height="48" fill="#1e293b"/><rect x="7" y="13" width="34" height="24" rx="6" fill="#8B5CF6"/><rect x="7" y="18" width="34" height="5" fill="#06B6D4"/><circle cx="33" cy="30" r="3" fill="#fff"/>`,
Social:`<rect width="48" height="48" fill="#1e293b"/><circle cx="18" cy="18" r="6" fill="#38bdf8"/><circle cx="32" cy="20" r="5" fill="#a78bfa"/><path d="M7 39 Q18 28 29 39" fill="#38bdf8"/><path d="M27 39 Q34 31 42 39" fill="#a78bfa"/>`,
AI:`<rect width="48" height="48" fill="#1e293b"/><rect x="14" y="14" width="20" height="20" rx="4" fill="#10A37F"/><rect x="20" y="20" width="8" height="8" rx="2" fill="#fff"/><g stroke="#67e8f9" stroke-width="3" stroke-linecap="round"><line x1="19" y1="8" x2="19" y2="13"/><line x1="29" y1="8" x2="29" y2="13"/><line x1="19" y1="35" x2="19" y2="40"/><line x1="29" y1="35" x2="29" y2="40"/><line x1="8" y1="19" x2="13" y2="19"/><line x1="8" y1="29" x2="13" y2="29"/><line x1="35" y1="19" x2="40" y2="19"/><line x1="35" y1="29" x2="40" y2="29"/></g>`,
Other:`<rect width="48" height="48" fill="#1e293b"/><path d="M24 6 L38 11 V24 Q38 36 24 42 Q10 36 10 24 V11 Z" fill="#02E2AC"/><polyline points="17,24 22,29 32,18" fill="none" stroke="#0e0333" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`};
function catLogo(c){return `<span class="brandlogo cat" role="img" aria-label="${c} logo"><svg viewBox="0 0 48 48" aria-hidden="true">${CATLOGO[c]||""}</svg></span>`}

const LEVELS=[[0,"Newcomer"],[100,"Verified Human"],[250,"Web3 Citizen"],[450,"Proof Master"],[650,"Identity Elite"],[850,"NOPA Legend"]];
const BADGES=[["🌱","First Proof",1],["🛡️","5 Proofs",5],["⭐","Score 250",0,250],["🔥","Score 500",0,500],["👑","Score 850",0,850],["🏆","All Categories",0,0,1]];
let S={};try{S=JSON.parse(localStorage.getItem("nopa")||"{}")||{}}catch(e){S={}}S.proofs=S.proofs||{};S.profile=S.profile||{};S.account=S.account||null;S.social=S.social||{};S.accounts=S.accounts||{};
let cat="All",current=null;const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem("nopa",JSON.stringify(S));
const score=()=>PROOFS.reduce((t,p)=>t+(S.proofs[p.id]?p.pts:0),0);
const level=s=>{let l=LEVELS[0];for(const x of LEVELS)if(s>=x[0])l=x;return l};
let toastTimer=null;function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2600)}
function go(id,fromHash){if(!PAGES.some(p=>p[0]===id))id="home";
document.querySelectorAll(".page").forEach(p=>p.classList.toggle("on",p.id==="page-"+id));
document.querySelectorAll("#menu button.nav").forEach(b=>b.classList.toggle("on",b.dataset.page===id));
closeMenu();if(fromHash)history.replaceState(null,"","#"+id);else if(location.hash!=="#"+id)history.pushState(null,"","#"+id);window.scrollTo({top:0,behavior:"smooth"})}
window.addEventListener("hashchange",()=>go((location.hash||"#home").slice(1),true));
function renderMenu(){const s=score(),done=Object.keys(S.proofs).length;
const item=id=>{const p=PAGES.find(x=>x[0]===id);return `<button class="nav" data-page="${p[0]}" onclick="go('${p[0]}')"><span class="mi">${navIcon(p[1])}</span><span class="mt">${p[2]}<small>${p[3]}</small></span>${p[0]==="proofs"?`<span class="pill">${done}/${PROOFS.length}</span>`:`<span class="chev">›</span>`}</button>`};
$("menu").innerHTML=`<div class="mhead"><img src="logo.webp" alt="NOPA logo"><div><b>NOPA</b><small>Identity Passport</small></div><button class="mclose" id="menuClose" aria-label="Close menu">✕</button></div>
<div class="mscore"><div class="lab">Identity Score</div><div class="num">${s} <span>/ 1000</span></div>
<div class="bar"><i style="width:${s/10}%"></i></div>
<div class="row"><span class="lvl">${level(s)[1]}</span><span>${done}/${PROOFS.length} proofs</span></div></div>`
+MENU_SECTIONS.map(sec=>`<div class="msec">${sec[0]}</div>`+sec[1].map(item).join("")).join("")
+`<div class="mfoot"><div class="by">Built by <b style="color:#fff">Novelp99</b> 🇧🇩</div>
<div class="mlinks"><a href="https://github.com/Habib54y" target="_blank" rel="noopener">GitHub · Habib54y<span class="ext">↗</span></a>
<a href="https://x.com/Novelp99" target="_blank" rel="noopener">𝕏 · @Novelp99<span class="ext">↗</span></a></div></div>`;
$("menuClose").onclick=closeMenu;
const cur=(location.hash||"#home").slice(1);
document.querySelectorAll("#menu button.nav").forEach(b=>b.classList.toggle("on",b.dataset.page===cur))}
renderMenu();
function openMenu(){$("menu").hidden=false;requestAnimationFrame(()=>{$("menu").classList.add("open");$("scrim").classList.add("on")});$("dotsBtn").setAttribute("aria-expanded","true")}
function closeMenu(){$("menu").classList.remove("open");$("scrim").classList.remove("on");$("dotsBtn").setAttribute("aria-expanded","false");setTimeout(()=>{if(!$("menu").classList.contains("open"))$("menu").hidden=true},330)}
$("dotsBtn").onclick=e=>{e.stopPropagation();$("menu").classList.contains("open")?closeMenu():openMenu()};
$("scrim").onclick=closeMenu;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu();$("modal").hidden=true}});
$("modal").addEventListener("click",e=>{if(e.target===$("modal"))$("modal").hidden=true});
$("catChips").innerHTML=CATS.map(c=>`<button class="chip${c===cat?" on":""}" onclick="setCat('${c}')">${c}</button>`).join("");
function setCat(c){cat=c;document.querySelectorAll("#catChips .chip").forEach(x=>x.classList.toggle("on",x.textContent===c));renderProofs()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CATMETA={Exchange:["Exchange accounts"],Wallet:["Wallet • multi-chain"],Social:["Social reputation"],AI:["AI accounts"],Other:["More proofs"]};
function proofCard(p){return `
<div class="card proof ${S.proofs[p.id]?"done":""}"><div class="ico">${logo(p)}</div>
<div class="meta"><h3>${p.name}</h3><small>${p.desc}${S.proofs[p.id]?" • ✅ Connected":""}</small></div>
<div><div class="pts">+${p.pts}</div><button class="verify" onclick="openProof('${p.id}')">${S.proofs[p.id]?"Connected ✓":S.account?"Connect":"🔐 Login to Connect"}</button></div></div>`}
function renderProofs(){const cats=cat==="All"?CATS.slice(1):[cat];
$("proofGrid").innerHTML=cats.map(c=>{const list=PROOFS.filter(p=>p.cat===c);
const done=list.filter(p=>S.proofs[p.id]).length;
return `<div class="catsec"><div class="cathead"><span>${catLogo(c)} ${c}</span><small>${CATMETA[c][0]} • ${done}/${list.length} connected</small><span class="line"></span></div>
<div class="grid">${list.map(proofCard).join("")}</div></div>`}).join("")}
let pendingConnect=false;
function needLogin(){if(S.account)return false;toast("🔐 Age login koro — login chara connect hobe na");go("login");return true}
function openProof(id){if(needLogin())return;current=PROOFS.find(p=>p.id===id);pendingConnect=false;
$("mTitle").innerHTML=logo(current,"md")+"Connect "+esc(current.name);
$("mSub").textContent="+"+current.pts+" points • "+current.desc;
$("mDisconnect").hidden=!S.proofs[current.id];
if(S.proofs[current.id]){$("mSteps").innerHTML=`<div class="step"><div class="n">✓</div><p><b style="color:#fff">Connected</b><br>${esc(S.proofs[current.id])}</p></div>`;
$("mNote").textContent="This proof is connected and its points are in your score. Disconnect removes it from this device.";}
else if(current.cat==="Wallet"){$("mSteps").innerHTML=`<div class="step"><div class="n">1</div><p>Tap Connect and approve in your wallet app${current.id==="solana"?" (Phantom / Solflare)":""}. NOPA only reads your public address.</p><button class="btn" id="mWallet">Connect Wallet</button></div>`;
$("mNote").textContent="Real wallet connection — no typing, no handle submit. Never share your seed phrase or private key.";
$("mWallet").onclick=connectWalletProof;}
else{$("mSteps").innerHTML=`<div class="step"><div class="n">1</div><p>Connect on the official ${esc(current.name)} site — log in there with your own account.</p><button class="btn" id="mOpen">Connect ↗</button></div>
<div class="step"><div class="n">2</div><p>Come back here after logging in and confirm your connection.</p><button class="btn" id="mConfirm" disabled>I connected — Verify</button></div>`;
$("mNote").textContent="Honest note: real OAuth/API verification is coming. In v1, after you log in on the official site, your connection is recorded locally on this device. NOPA never sees or asks for your password.";
$("mOpen").onclick=()=>{window.open(current.url,"_blank","noopener");pendingConnect=true;$("mConfirm").disabled=false;toast("Log in there, then tap Verify 👇")};
$("mConfirm").onclick=()=>{if(!pendingConnect)return;markConnected("Connected via official site • "+new Date().toLocaleDateString())};}
$("modal").hidden=false}
function markConnected(label){S.proofs[current.id]=label;save();$("modal").hidden=true;render();toast("✅ Connected +"+current.pts+" points — "+current.name)}
async function connectWalletProof(){
 if(current.id==="solana"){const sol=window.solana||window.phantom?.solana;
  if(!sol){toast("No Solana wallet found — opening Phantom");window.open("https://phantom.com","_blank","noopener");return}
  try{const r=await sol.connect();const a=r.publicKey.toString();markConnected("Solana: "+a.slice(0,6)+"…"+a.slice(-4))}catch(e){toast("Wallet connection cancelled")}return}
 if(!window.ethereum){toast("No wallet app found — open this page in your wallet browser");return}
 try{const a=await window.ethereum.request({method:"eth_requestAccounts"});S.wallet=a[0];
  if(current.chain){try{await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:current.chain}]})}catch(e){/* user may reject switch; address still connected */}}
  save();markConnected("Wallet: "+a[0].slice(0,6)+"…"+a[0].slice(-4))}catch(e){toast("Wallet connection cancelled")}}
$("mClose").onclick=()=>$("modal").hidden=true;
$("mDisconnect").onclick=()=>{delete S.proofs[current.id];if(S.social)delete S.social[current.id];save();$("modal").hidden=true;render();toast("Disconnected — "+current.name)};
$("connectBtn").onclick=async()=>{if(needLogin())return;if(!window.ethereum){toast("No wallet app found — open this page in your wallet browser");return}
try{const a=await window.ethereum.request({method:"eth_requestAccounts"});S.wallet=a[0];save();render();toast("Wallet connected ✅")}catch(e){toast("Wallet connection cancelled")}};
let pendingPhoto=null;
$("editProfile").onclick=()=>{if(needLogin())return;$("profileForm").hidden=false;$("profileForm").scrollIntoView({behavior:"smooth"})};
$("cancelProfile").onclick=()=>{pendingPhoto=null;$("profileForm").hidden=true;render()};
$("photoIn").onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();
img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
const m=Math.min(img.width,img.height);x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,256,256);
pendingPhoto=c.toDataURL("image/jpeg",.85);$("pfPhoto").src=pendingPhoto;URL.revokeObjectURL(img.src)};
img.src=URL.createObjectURL(f)};
$("saveProfile").onclick=()=>{const user=$("userIn").value.trim().replace(/^@/,"").toLowerCase(),email=$("emailIn").value.trim();
if(user&&!/^[a-z0-9_.-]{3,}$/.test(user)){toast("Username minimum 3: letters, numbers, _ . -");return}
if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Sothik email dao");return}
S.profile={name:$("nameIn").value.trim(),user:user?"@"+user:"",email,bio:$("bioIn").value.trim(),photo:pendingPhoto||S.profile.photo||""};
pendingPhoto=null;if(S.account){S.account.name=S.profile.name||S.account.name;if(user){S.account.user=user;S.accounts=S.accounts||{};S.accounts[user]={name:S.account.name,user,method:S.account.method||"username"}}}
save();render();renderAccount();$("profileForm").hidden=true;toast("Profile saved ✅")};
$("resetBtn").onclick=()=>{if(needLogin())return;if(confirm("Reset NOPA score and proofs on this device? Account and profile will stay.")){S.proofs={};S.social={};pendingSocial=null;save();render();renderAccount();toast("Score reset done")}};
$("shareBtn").onclick=async()=>{if(needLogin())return;const txt=`🪪 My NOPA Identity Score: ${score()}/1000 (${level(score())[1]})\n🛡️ Proofs: ${Object.keys(S.proofs).length}\nWelcome to NOPA 👉 https://habib54y.github.io/nopa/`;
try{await navigator.clipboard.writeText(txt);toast("Score card copied ✅")}catch(e){prompt("Copy your score card:",txt)}};
function render(){const s=score(),lv=level(s);["gateProofs","gateScore"].forEach(id=>{const e=$(id);if(e)e.hidden=!!S.account});
document.querySelectorAll(".scoreVal").forEach(e=>e.textContent=s);
document.querySelectorAll(".levelVal").forEach(e=>e.textContent=lv[1]);
$("scoreBar").style.width=(s/10)+"%";$("gaugeArc").style.strokeDashoffset=267-(267*s/1000);
const next=LEVELS.find(x=>x[0]>s);$("nextLevel").textContent=next?`${next[0]-s} points to ${next[1]}`:"Max level reached 👑";
$("walletState").textContent=S.wallet?"Connected: "+S.wallet.slice(0,6)+"…"+S.wallet.slice(-4):"No wallet connected yet.";
$("pWallet").textContent=S.wallet?S.wallet.slice(0,6)+"…"+S.wallet.slice(-4):"—";
$("pName").textContent=S.profile.name||S.profile.user||"—";
$("pProofs").textContent=Object.keys(S.proofs).length+" / "+PROOFS.length;
$("nameIn").value=S.profile.name||"";$("userIn").value=S.profile.user||"";$("bioIn").value=S.profile.bio||"";
if($("emailIn"))$("emailIn").value=S.profile.email||"";
if($("pfName")){$("pfName").textContent=S.profile.name||"NOPA User";$("pfUser").textContent=S.profile.user||"@username";
$("pfEmail").textContent=S.profile.email||"No email added";$("pfBio").textContent=S.profile.bio||"";
$("pfPhoto").src=S.profile.photo||"mascot.png"}
$("catScores").innerHTML=CATS.slice(1).map(c=>{const tot=PROOFS.filter(p=>p.cat===c).reduce((t,p)=>t+p.pts,0);
const got=PROOFS.filter(p=>p.cat===c&&S.proofs[p.id]).reduce((t,p)=>t+p.pts,0);
return `<div class="card" style="margin-bottom:10px"><b>${c}</b> <span style="float:right">${got}/${tot}</span><div class="bar"><i style="width:${tot?got/tot*100:0}%"></i></div></div>`}).join("");
const catsDone=new Set(PROOFS.filter(p=>S.proofs[p.id]).map(p=>p.cat)).size;
$("badgeGrid").innerHTML=BADGES.map(b=>{const un=b[4]?catsDone>=5:(b[3]?s>=b[3]:Object.keys(S.proofs).length>=b[2]);
return `<div class="card badge ${un?"un":""}"><div class="ico">${b[0]}</div><h3>${b[1]}</h3><p>${un?"Unlocked ✅":"Locked"}</p></div>`}).join("");
renderProofs();try{renderSettings()}catch(e){}try{renderMenu()}catch(e){}try{renderAccount()}catch(e){}}
render();go((location.hash||"#home").slice(1),true);


// NOPA account: wallet login + local username signup + social connect (honest local v1)
S.account=S.account||null;S.social=S.social||{};
const SOCIAL={google:["Google","https://accounts.google.com"],x:["X","https://x.com/login"],github:["GitHub","https://github.com/login"]};
function renderAccount(){const a=S.account,el=$("accountState");if(!el)return;
el.innerHTML=a?`<div class="ico">✅</div><h3>Logged in as ${esc(a.name||a.user||"NOPA user")}</h3><p>${a.user?"@"+esc(a.user.replace(/^@/,""))+" • ":""}${a.method==="wallet"?"Wallet login":a.method==="username"?"Username account":"Connected account"}${S.wallet?"<br>👛 "+esc(S.wallet.slice(0,6)+"…"+S.wallet.slice(-4)):""}<br>⭐ Score ${score()}/1000 • ${level(score())[1]}</p><br><button class="btn ghost" id="logoutBtn">Logout</button>`
:`<div class="ico">👋</div><h3>Not logged in yet</h3><p>Create your free NOPA account below — wallet, username, or Google / X / GitHub.</p>`;
const lo=$("logoutBtn");if(lo)lo.onclick=()=>{S.account=null;save();render();renderProofs();renderAccount();toast("Logged out 👋")};
$("socialState").innerHTML=Object.keys(SOCIAL).map(k=>`<p style="color:var(--mut);font-size:13px;margin:4px 0">${(S.social||{})[k]?"✅":"⚪"} ${SOCIAL[k][0]} ${(S.social||{})[k]?"connected":"not connected"}</p>`).join("");bindSocialButtons()}
function setAccount(a){S.account=a;if(a.user){const u=a.user.replace(/^@/,"").toLowerCase();S.accounts=S.accounts||{};S.accounts[u]={name:a.name||u,user:u,method:a.method||"username"}}if(a.name)S.profile.name=a.name;if(a.user)S.profile.user=a.user.startsWith("@")?a.user:"@"+a.user;save();render();renderProofs();renderAccount()}
$("walletLoginBtn").onclick=async()=>{if(!window.ethereum){toast("No wallet app found — open NOPA in your wallet browser");return}
try{const acc=await window.ethereum.request({method:"eth_requestAccounts"});S.wallet=acc[0];
setAccount({method:"wallet",name:S.profile.name||"Wallet User",user:S.profile.user||"",wallet:acc[0],at:Date.now()});
toast("Wallet login success ✅")}catch(e){toast("Wallet login cancelled")}};
$("signupBtn").onclick=()=>{const name=$("suName").value.trim(),user=$("suUser").value.trim().replace(/^@/,"").toLowerCase();
if(user.length<3){toast("Username minimum 3 characters");return}
if(!/^[a-z0-9_.-]+$/.test(user)){toast("Username: letters, numbers, _ . - only");return}
setAccount({method:"username",name:name||user,user,at:Date.now()});toast("Account created 🎉 Welcome @"+user)};
$("loginBtn").onclick=()=>{const user=$("liUser").value.trim().replace(/^@/,"").toLowerCase();
const saved=(S.accounts||{})[user]||(S.account&&S.account.user===user?S.account:null);
if(!saved){toast("Username not found on this device — sign up first");return}
setAccount({method:saved.method||"username",name:saved.name||user,user,at:Date.now()});
toast("Welcome back @"+user+" 👋")};
const SOCIAL_LABEL={google:"G\u00a0 Connect Google",x:"𝕏\u00a0 Connect X",github:"🐙 Connect GitHub"};
let pendingSocialLogin=null;
function bindSocialButtons(){document.querySelectorAll("[data-social]").forEach(b=>{const k=b.dataset.social;
if((S.social||{})[k]){b.textContent="✅ "+SOCIAL[k][0]+" Connected";b.onclick=()=>toast(SOCIAL[k][0]+" already connected ✅");return}
if(pendingSocialLogin===k){b.textContent="✓ I logged in on "+SOCIAL[k][0]+" — Confirm";
b.onclick=()=>{pendingSocialLogin=null;S.social[k]=true;if(k==="x")S.proofs.x=S.proofs.x||"Connected via X login";if(k==="github")S.proofs.github=S.proofs.github||"Connected via GitHub login";
setAccount({method:k,name:S.profile.name||SOCIAL[k][0]+" User",user:S.profile.user||"",at:Date.now()});
toast(SOCIAL[k][0]+" connected ✅");render()};return}
b.textContent=SOCIAL_LABEL[k];
b.onclick=()=>{window.open(SOCIAL[k][1],"_blank","noopener");pendingSocialLogin=k;bindSocialButtons();
toast(SOCIAL[k][0]+" official site e login kore Confirm chap dao 👇")}})}
renderAccount();


// NOPA Settings — social accounts: Discord / GitHub / X / Telegram connect + score proof sync
S.social=S.social||{};
const SETTINGS_SOCIAL=["discord","github","x","telegram"].map(id=>PROOFS.find(p=>p.id===id));
let pendingSocial=null;
function syncSocialProofs(){let changed=false;
SETTINGS_SOCIAL.forEach(p=>{if(S.social[p.id]&&!S.proofs[p.id]){S.proofs[p.id]="Connected in Settings";changed=true}
else if(S.proofs[p.id]&&!S.social[p.id]){S.social[p.id]=true;changed=true}});
if(changed)save()}
function renderSettings(){const grid=$("settingsSocial");if(!grid)return;syncSocialProofs();
const gate=$("gateSettings");if(gate)gate.hidden=!!S.account;
const connected=SETTINGS_SOCIAL.filter(p=>S.proofs[p.id]);
const got=connected.reduce((t,p)=>t+p.pts,0),tot=SETTINGS_SOCIAL.reduce((t,p)=>t+p.pts,0);
$("settingsSummary").innerHTML=`<div class="ico">🌐</div><h3>Connected social accounts: ${connected.length} / ${SETTINGS_SOCIAL.length}</h3>
<p>Social score: <b style="color:#67e8f9">${got}/${tot} points</b> • Total Identity Score: <b style="color:#fff">${score()}/1000</b> (${level(score())[1]})</p>
<div class="connlist">${connected.length?connected.map(p=>`<span>${logo(p,"sm")}${p.name} ✅ +${p.pts}</span>`).join(""):`<span style="border-color:var(--line);background:#ffffff10;color:var(--mut)">No social account connected yet</span>`}</div>`;
grid.innerHTML=SETTINGS_SOCIAL.map(p=>{const on=!!S.proofs[p.id],pend=pendingSocial===p.id;
return `<div class="card socrow ${on?"done":""}"><div class="ico">${logo(p)}</div>
<div class="meta"><h3>${p.name}</h3><small>${p.desc}${on?" • ✅ Connected":" • Not connected"}</small></div>
<div style="text-align:right"><div class="pts">+${p.pts}</div>
${on&&!S.account?`<button class="verify" onclick="needLogin()">🔐 Login</button>`:on?`<button class="disc" onclick="disconnectSocial('${p.id}')">Disconnect</button>`
:!S.account?`<button class="verify" onclick="needLogin()">🔐 Login to Connect</button>`
:pend?`<button class="verify" onclick="confirmSocial('${p.id}')">✓ I connected — Verify</button>`
:`<button class="verify" onclick="connectSocial('${p.id}')">Connect ↗</button>`}
</div></div>`}).join("")}
function connectSocial(id){if(needLogin())return;const p=PROOFS.find(x=>x.id===id);
window.open(p.url,"_blank","noopener");pendingSocial=id;renderSettings();
toast(p.name+" official site e login kore Verify chap dao 👇")}
function confirmSocial(id){if(needLogin())return;const p=PROOFS.find(x=>x.id===id);
const already=!!S.proofs[id];S.social[id]=true;
S.proofs[id]=S.proofs[id]||"Connected in Settings • "+new Date().toLocaleDateString();
pendingSocial=null;save();render();renderAccount();
toast(already?"✅ "+p.name+" already connected":"✅ "+p.name+" connected +"+p.pts+" points")}
function disconnectSocial(id){const p=PROOFS.find(x=>x.id===id);
delete S.proofs[id];delete S.social[id];if(pendingSocial===id)pendingSocial=null;
save();render();renderAccount();toast("Disconnected "+p.name+" — score -"+p.pts)}
renderSettings();

// NOPA Help live chat AI — language detect: Bengali / Roman Bengali / English
const QUICK=["How to increase score?","Score kivabe barabo?","স্কোর কীভাবে বাড়াবো?","What proofs are there?","Ki ki proof ache?","কী কী প্রুফ আছে?","How to connect wallet?","Wallet connect kivabe?","ওয়ালেট কানেক্ট কীভাবে?","Which chains supported?","Social proofs?","AI proofs?","Exchange proofs?","Is it safe?","Safe to?","নিরাপদ তো?","Badges ki ki?","NOPA ki?","নোপা কী?"];
function bubble(txt,me){const d=document.createElement("div");
d.style.cssText=`max-width:88%;padding:12px 14px;border-radius:18px;line-height:1.6;white-space:pre-line;font-size:15px;${me?"align-self:flex-end;background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;border-bottom-right-radius:6px":"align-self:flex-start;background:#ffffff12;border:1px solid #262a52;border-bottom-left-radius:6px"}`;
d.textContent=txt;$("chatBox").appendChild(d);$("chatBox").scrollTop=1e9}
function langOf(q){if(/[\u0980-\u09FF]/.test(q))return"bn";
const r=["kivabe","ki ","ki?","ache","hobe","korbo","barabo","barbe","bolo","dao","bhai","tumi","amar","kore","korte","lagbe","chai","na ","keno","kothay","sob","gula","mane","thik","valo","sundor","nopa ki","safe to","connect kivabe","proof ache","score bar"];
const l=" "+q.toLowerCase()+" ";return r.some(w=>l.includes(w))?"rb":"en"}
function nopaAI(raw){const q=raw.toLowerCase(),L=langOf(raw),s=score(),lv=level(s)[1],done=Object.keys(S.proofs).length;
const has=(...w)=>w.some(x=>q.includes(x));
const T=(en,rb,bn)=>L==="bn"?bn:L==="rb"?rb:en;
if(has("score","point","increase","barab","level","স্কোর","পয়েন্ট","লেভেল","বাড়াব","বাড়বে"))return T(
`⭐ Your Identity Score is ${s}/1000 — Level: ${lv} (${done}/${PROOFS.length} proofs connected).\n\nHow to increase:\n1) Open ⋮ menu → Proofs\n2) Pick a category: Exchange / Wallet / Social / AI / Other\n3) Tap Connect (no handle typing — you log in on the official site, wallet connects through your wallet app)\n4) Score rises instantly\n\nBiggest proofs: Ethereum wallet +60, Binance +50, Base +50, X +50, GitHub +50, Gitcoin Passport +50, Primus +50.\nLevels: Newcomer (0) → Verified Human (100) → Web3 Citizen (250) → Proof Master (450) → Identity Elite (650) → NOPA Legend (850).`,
`⭐ Tomar Identity Score ${s}/1000 — Level: ${lv} (${done}/${PROOFS.length} proof connect).\n\nScore barate:\n1) ⋮ menu → Proofs e jao\n2) Category bachai koro: Exchange / Wallet / Social / AI / Other\n3) Connect chap dao (handle type lagbe na — official site e login, wallet app diye connect)\n4) Score sathe sathe barbe\n\nBoro proof gula: Ethereum wallet +60, Binance +50, Base +50, X +50, GitHub +50, Gitcoin Passport +50, Primus +50.\nLevel: Newcomer (0) → Verified Human (100) → Web3 Citizen (250) → Proof Master (450) → Identity Elite (650) → NOPA Legend (850).`,
`⭐ আপনার Identity Score ${s}/1000 — লেভেল: ${lv} (${done}/${PROOFS.length}টি প্রুফ কানেক্ট)।\n\nস্কোর বাড়াতে:\n১) ⋮ মেনু → Proofs-এ যান\n২) ক্যাটাগরি বাছাই করুন: Exchange / Wallet / Social / AI / Other\n৩) Connect চাপ দিন (হ্যান্ডেল টাইপ লাগবে না — অফিসিয়াল সাইটে লগইন, ওয়ালেট অ্যাপ দিয়ে কানেক্ট)\n৪) স্কোর সাথে সাথে বাড়বে\n\nবড় প্রুফ: Ethereum ওয়ালেট +60, Binance +50, Base +50, X +50, GitHub +50, Gitcoin Passport +50, Primus +50।\nলেভেল: Newcomer (0) → Verified Human (100) → Web3 Citizen (250) → Proof Master (450) → Identity Elite (650) → NOPA Legend (850)।`);
if(has("wallet","metamask","phantom","address","ওয়ালেট","কানেক্ট"))return T(
`👛 Wallet connect:\n1) ⋮ → Identity → Connect Wallet\n2) Approve in your wallet app (MetaMask/Trust Wallet etc.)\n3) NOPA only reads your PUBLIC address — never seed phrase/private key\n\nThen ⋮ → Proofs → Wallet: each chain Connect switches your wallet to that network (Ethereum, Base, BNB, Polygon, Arbitrum, ENS). Solana connects via Phantom/Solflare.`,
`👛 Wallet connect:\n1) ⋮ → Identity → Connect Wallet\n2) Wallet app e approve dao (MetaMask/Trust Wallet)\n3) NOPA sudu PUBLIC address pore — seed phrase/private key kokhono na\n\nTarpor ⋮ → Proofs → Wallet: prottek chain Connect korle wallet sei network e switch hobe (Ethereum, Base, BNB, Polygon, Arbitrum, ENS). Solana Phantom/Solflare diye.`,
`👛 ওয়ালেট কানেক্ট:\n১) ⋮ → Identity → Connect Wallet\n২) ওয়ালেট অ্যাপে approve দিন (MetaMask/Trust Wallet)\n৩) NOPA শুধু PUBLIC address পড়ে — seed phrase/private key কখনো না\n\nতারপর ⋮ → Proofs → Wallet: প্রতিটা chain Connect করলে ওয়ালেট সেই নেটওয়ার্কে switch হবে (Ethereum, Base, BNB, Polygon, Arbitrum, ENS)। Solana Phantom/Solflare দিয়ে।`);
if(has("chain","network","base","ethereum","solana","bnb","polygon","arbitrum","ens","চেইন","নেটওয়ার্ক"))return T(
`⛓️ Supported chains (Wallet category):\n• Ethereum +60\n• Base +50\n• BNB Chain +40\n• Polygon +40\n• Arbitrum +40\n• Solana +40\n• ENS / onchain name +30\nMulti-chain proof = stronger identity, because a real human is active on many networks.`,
`⛓️ Supported chain gula (Wallet category):\n• Ethereum +60\n• Base +50\n• BNB Chain +40\n• Polygon +40\n• Arbitrum +40\n• Solana +40\n• ENS / onchain name +30\nMulti-chain proof mane strong identity — real manush onek network ei active thake.`,
`⛓️ সাপোর্টেড chain (Wallet ক্যাটাগরি):\n• Ethereum +60\n• Base +50\n• BNB Chain +40\n• Polygon +40\n• Arbitrum +40\n• Solana +40\n• ENS / onchain name +30\nMulti-chain প্রুফ মানেই শক্ত identity — আসল মানুষ অনেক নেটওয়ার্কেই active থাকে।`);
if(has("social","twitter","github","discord","telegram","youtube","সোশ্যাল"))return T(
`🌐 Social proofs:\n• X (Twitter) +50\n• GitHub +50 — builder proof\n• Discord +40\n• Telegram +40\n• YouTube +30 — creator proof\nConnect: ⋮ → Proofs → Social → Connect opens the official site, log in there, then tap "I connected — Verify".`,
`🌐 Social proof gula:\n• X (Twitter) +50\n• GitHub +50 — builder proof\n• Discord +40\n• Telegram +40\n• YouTube +30 — creator proof\nConnect: ⋮ → Proofs → Social → Connect chap dile official site khulbe, login kore "I connected — Verify" chap dao.`,
`🌐 Social প্রুফ:\n• X (Twitter) +50\n• GitHub +50 — builder প্রুফ\n• Discord +40\n• Telegram +40\n• YouTube +30 — creator প্রুফ\nConnect: ⋮ → Proofs → Social → Connect চাপ দিলে অফিসিয়াল সাইট খুলবে, লগইন করে "I connected — Verify" চাপ দিন।`);
if(has("ai","chatgpt","gemini","claude","agent","এআই"))return T(
`🤖 AI proofs:\n• ChatGPT / OpenAI +40\n• Google Gemini +30\n• Claude AI +30\n• AI Agent Activity +40\nWhy AI in identity? Future identity = human + the AI agents they control. Connect in ⋮ → Proofs → AI.`,
`🤖 AI proof gula:\n• ChatGPT / OpenAI +40\n• Google Gemini +30\n• Claude AI +30\n• AI Agent Activity +40\nAI keno identity te? Future identity = manush + tar control kora AI agent. ⋮ → Proofs → AI theke connect koro.`,
`🤖 AI প্রুফ:\n• ChatGPT / OpenAI +40\n• Google Gemini +30\n• Claude AI +30\n• AI Agent Activity +40\nAI কেন identity-তে? ভবিষ্যতের identity = মানুষ + তার নিয়ন্ত্রণের AI agent। ⋮ → Proofs → AI থেকে কানেক্ট করুন।`);
if(has("exchange","binance","bybit","okx","coinbase","kucoin","এক্সচেঞ্জ"))return T(
`🔁 Exchange proofs:\n• Binance +50\n• Bybit +40\n• OKX +40\n• Coinbase +40\n• KuCoin +30\nThey prove you are a real market participant. Connect in ⋮ → Proofs → Exchange — official site opens for login, NOPA never sees your password.`,
`🔁 Exchange proof gula:\n• Binance +50\n• Bybit +40\n• OKX +40\n• Coinbase +40\n• KuCoin +30\nEgula proman kore tumi real market participant. ⋮ → Proofs → Exchange theke connect koro — official site e login, NOPA password dekhe na.`,
`🔁 Exchange প্রুফ:\n• Binance +50\n• Bybit +40\n• OKX +40\n• Coinbase +40\n• KuCoin +30\nএগুলো প্রমাণ করে আপনি আসল market participant। ⋮ → Proofs → Exchange থেকে কানেক্ট করুন — অফিসিয়াল সাইটে লগইন, NOPA পাসওয়ার্ড দেখে না।`);
if(has("proof","stamp","verify","ki ki","ache","প্রুফ","কী কী","আছে"))return T(
`🛡️ NOPA has ${PROOFS.length} proofs in 5 categories:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nTotal possible: 1000. Open ⋮ → Proofs, pick a category bag and tap Connect.`,
`🛡️ NOPA te ${PROOFS.length} ta proof, 5 category te vag kora:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nMot 1000 score. ⋮ → Proofs e giye category bag theke Connect chap dao.`,
`🛡️ NOPA-তে ${PROOFS.length}টি প্রুফ, ৫টি ক্যাটাগরিতে ভাগ করা:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nমোট ১০০০ স্কোর। ⋮ → Proofs-এ গিয়ে ক্যাটাগরি থেকে Connect চাপ দিন।`);
if(has("safe","seed","private","password","hack","scam","নিরাপদ","সেফ"))return T(
`🔒 Safety — very important:\n• NOPA NEVER asks seed phrase, private key or password. Anyone asking = scam.\n• Wallet connect only reads your public address.\n• Exchange/Social/AI login happens on the OFFICIAL site, not here.\n• v1: score, profile and proofs stay in this browser (localStorage). Nothing uploaded.\n• Honest label: non-wallet proofs are local stamps until real OAuth/API + zk verification connects.`,
`🔒 Safety — khub important:\n• NOPA kokhono seed phrase, private key, password chay na. Keu chaile scam.\n• Wallet connect sudu public address pore.\n• Exchange/Social/AI login OFFICIAL site e hoi, ekhane na.\n• v1: score, profile, proof ei browser ei thake (localStorage). Kichu upload hoina.\n• Honest kotha: wallet chara proof gula ekhon local stamp, real OAuth/API + zk verification pore asbe.`,
`🔒 নিরাপত্তা — খুব গুরুত্বপূর্ণ:\n• NOPA কখনো seed phrase, private key, পাসওয়ার্ড চায় না। কেউ চাইলে scam।\n• ওয়ালেট কানেক্ট শুধু public address পড়ে।\n• Exchange/Social/AI লগইন OFFICIAL সাইটে হয়, এখানে না।\n• v1: স্কোর, প্রোফাইল, প্রুফ এই ব্রাউজারেই থাকে (localStorage)। কিছু upload হয় না।\n• সৎ কথা: ওয়ালেট ছাড়া প্রুফগুলো এখন local stamp, আসল OAuth/API + zk verification পরে আসবে।`);
if(has("badge","legend","elite","ব্যাজ"))return T(
`🏆 Badges (see ⋮ → Score):\n🌱 First Proof • 🛡️ 5 Proofs • ⭐ Score 250 • 🔥 Score 500 • 👑 Score 850 • 🏆 All Categories\nYou have ${done} proofs and score ${s}/1000 (${lv}).`,
`🏆 Badge gula (⋮ → Score e dekho):\n🌱 First Proof • 🛡️ 5 Proofs • ⭐ Score 250 • 🔥 Score 500 • 👑 Score 850 • 🏆 All Categories\nTomar ${done} proof, score ${s}/1000 (${lv}).`,
`🏆 ব্যাজ (⋮ → Score-এ দেখুন):\n🌱 First Proof • 🛡️ 5 Proofs • ⭐ Score 250 • 🔥 Score 500 • 👑 Score 850 • 🏆 All Categories\nআপনার ${done}টি প্রুফ, স্কোর ${s}/1000 (${lv})।`);
if(has("share","card","post","শেয়ার"))return T(
`📣 Share your score:\n⋮ → Identity → Copy Score Card → paste on X/Telegram anywhere.\nIt shows your score ${s}/1000, level ${lv} and ${done} proofs.`,
`📣 Score share koro:\n⋮ → Identity → Copy Score Card → X/Telegram e paste dao.\nTomar score ${s}/1000, level ${lv}, ${done} proof dekhabe.`,
`📣 স্কোর শেয়ার করুন:\n⋮ → Identity → Copy Score Card → X/Telegram-এ paste দিন।\nআপনার স্কোর ${s}/1000, লেভেল ${lv}, ${done}টি প্রুফ দেখাবে।`);
if(has("login","signup","sign up","account","লগইন","অ্যাকাউন্ট"))return T(
`🔐 Login / Sign Up (⋮ → Login):\n• 👛 Wallet Login — approve in wallet app, only public address read\n• ✍️ Username account — display name + username, no password in v1\n• 🌐 Connect Google / X / GitHub — login on official site, then confirm\nHonest v1: account stored only in this browser, no server account yet.`,
`🔐 Login / Sign Up (⋮ → Login):\n• 👛 Wallet Login — wallet app e approve, sudu public address\n• ✍️ Username account — display name + username, v1 e password nai\n• 🌐 Connect Google / X / GitHub — official site e login kore confirm\nHonest v1: account sudu ei browser ei thake, server account ekhono nai.`,
`🔐 Login / Sign Up (⋮ → Login):\n• 👛 Wallet Login — ওয়ালেট অ্যাপে approve, শুধু public address\n• ✍️ Username account — display name + username, v1-এ পাসওয়ার্ড নেই\n• 🌐 Connect Google / X / GitHub — অফিসিয়াল সাইটে লগইন করে confirm\nসৎ v1: অ্যাকাউন্ট শুধু এই ব্রাউজারেই থাকে, server account এখনো নেই।`);
if(has("profile","name","username","প্রোফাইল"))return T(
`👤 Profile: ⋮ → Profile — set display name, username and bio, then Save Profile.\nIt shows on your NOPA Passport (⋮ → Identity) and stays only on this device.`,
`👤 Profile: ⋮ → Profile — display name, username, bio bosiye Save Profile dao.\nNOPA Passport e (⋮ → Identity) dekhabe, sudu ei device ei thakbe.`,
`👤 প্রোফাইল: ⋮ → Profile — display name, username, bio বসিয়ে Save Profile দিন।\nNOPA Passport-এ (⋮ → Identity) দেখাবে, শুধু এই ডিভাইসেই থাকবে।`);
if(has("reset","delete","clear","রিসেট"))return T(
`♻️ Reset: ⋮ → Profile → Reset Score.\nThis clears proofs and profile from this device only.`,
`♻️ Reset: ⋮ → Profile → Reset Score.\nEi device theke proof ar profile muche jabe.`,
`♻️ রিসেট: ⋮ → Profile → Reset Score।\nএই ডিভাইস থেকে প্রুফ আর প্রোফাইল মুছে যাবে।`);
if(has("roadmap","future","v2","next","ভবিষ্যৎ"))return T(
`🗺️ NOPA Roadmap:\nv1 demo score (now) → real API/OAuth verification → privacy-preserving zk proofs (prove facts without exposing accounts) → shareable passport → community & campaign integrations (airdrop/whitelist anti-Sybil).`,
`🗺️ NOPA Roadmap:\nv1 demo score (ekhon) → real API/OAuth verification → privacy zk proof (account na dekhiye proman) → shareable passport → community & campaign integration (airdrop/whitelist anti-Sybil).`,
`🗺️ NOPA Roadmap:\nv1 demo স্কোর (এখন) → আসল API/OAuth verification → privacy zk প্রুফ (অ্যাকাউন্ট না দেখিয়ে প্রমাণ) → shareable passport → community ও campaign integration (airdrop/whitelist anti-Sybil)।`);
if(has("who","owner","novelp","developer","banai","made","কে বানাই","মালিক"))return T(
`👑 NOPA is built by Novelp99, a developer from Bangladesh 🇧🇩\n𝕏 @Novelp99 • GitHub Habib54y\nLinks: footer + ⋮ menu bottom, with logo and mascot.`,
`👑 NOPA banaiyeche Novelp99, Bangladesh er developer 🇧🇩\n𝕏 @Novelp99 • GitHub Habib54y\nLink footer + ⋮ menu niche, logo ar mascot soho.`,
`👑 NOPA বানিয়েছেন Novelp99, বাংলাদেশের developer 🇧🇩\n𝕏 @Novelp99 • GitHub Habib54y\nলিংক footer + ⋮ মেনুর নিচে, লোগো আর mascot সহ।`);
if(has("nopa","about","project","passport","identity","নোপা","কী","পরিচয়"))return T(
`🪪 NOPA = Web3 Identity & Proof passport.\n\nOne person lives in many places: exchange, multi-chain wallet, X/GitHub/Discord/Telegram/YouTube, AI tools. NOPA brings all proofs into ONE Identity Score (0–1000) with levels & badges — like Gitcoin Passport stamps + Primus-style proof, in one passport.\n\nUse: communities, airdrops, whitelists, DAO — prove real human, stop bots/Sybil.\nYour score now: ${s}/1000 (${lv}). Full introduction is on Home, details in ⋮ → About.`,
`🪪 NOPA = Web3 Identity & Proof passport.\n\nEk manush onek jaygay thake: exchange, multi-chain wallet, X/GitHub/Discord/Telegram/YouTube, AI tool. NOPA sob proof ek Identity Score e (0–1000) ane, level & badge soho — Gitcoin Passport stamp + Primus style proof, ek passport e.\n\nKaje lage: community, airdrop, whitelist, DAO — real manush proman, bot/Sybil bondho.\nTomar score ekhon: ${s}/1000 (${lv}). Boro introduction Home e, details ⋮ → About e.`,
`🪪 NOPA = Web3 Identity ও Proof passport।\n\nএক মানুষ অনেক জায়গায় থাকে: exchange, multi-chain ওয়ালেট, X/GitHub/Discord/Telegram/YouTube, AI টুল। NOPA সব প্রুফ এক Identity Score-এ (০–১০০০) আনে, লেভেল ও ব্যাজ সহ — Gitcoin Passport stamp + Primus style প্রুফ, এক passport-এ।\n\nকাজে লাগে: community, airdrop, whitelist, DAO — আসল মানুষ প্রমাণ, bot/Sybil বন্ধ।\nআপনার স্কোর এখন: ${s}/1000 (${lv})। বড় introduction Home-এ, details ⋮ → About-এ।`);
if(has("hi","hello","salam","hey","আসসালামু","হাই","হ্যালো"))return T(
`👋 Welcome to NOPA! I answer in English, Roman Bengali and Bengali — ask in your language.\nTry: "How to increase score?" / "Score kivabe barabo?" / "স্কোর কীভাবে বাড়াবো?"`,
`👋 Welcome to NOPA bhai! Ami English, Roman Bengali, Bengali — sob language ei answer di.\nJigges koro: "Score kivabe barabo?" / "Ki ki proof ache?" / "Wallet connect kivabe?"`,
`👋 Welcome to NOPA! আমি English, Roman Bengali, বাংলা — সব ভাষায় উত্তর দিই।\nজিজ্ঞেস করুন: "স্কোর কীভাবে বাড়াবো?" / "কী কী প্রুফ আছে?" / "ওয়ালেট কানেক্ট কীভাবে?"`);
return T(
`🤖 I can answer in detail about NOPA: score & levels, all ${PROOFS.length} proofs, wallet connect, chains, exchange, social, AI proofs, badges, profile, sharing, safety, roadmap and the builder.\nYour score: ${s}/1000 (${lv}).\nTry a quick question below 👇 or ask in Bengali / Roman Bengali / English.`,
`🤖 Ami NOPA niye bistarito answer dite pari: score & level, sob ${PROOFS.length} proof, wallet connect, chain, exchange, social, AI proof, badge, profile, share, safety, roadmap, builder.\nTomar score: ${s}/1000 (${lv}).\nNiche quick question chap dao 👇 ba Bengali / Roman Bengali / English e jigges koro.`,
`🤖 আমি NOPA নিয়ে বিস্তারিত উত্তর দিতে পারি: স্কোর ও লেভেল, সব ${PROOFS.length}টি প্রুফ, ওয়ালেট কানেক্ট, chain, exchange, social, AI প্রুফ, ব্যাজ, প্রোফাইল, শেয়ার, নিরাপত্তা, roadmap, builder।\nআপনার স্কোর: ${s}/1000 (${lv})।\nনিচে quick question চাপ দিন 👇 বা বাংলা / Roman Bengali / English-এ জিজ্ঞেস করুন।`)}
function sendChat(){const v=$("chatIn").value.trim();if(!v)return;bubble(v,1);$("chatIn").value="";
setTimeout(()=>bubble(nopaAI(v),0),300)}
$("chatSend").onclick=sendChat;
$("chatIn").addEventListener("keydown",e=>{if(e.key==="Enter")sendChat()});
$("quickQ").innerHTML=QUICK.map(q=>`<button class="chip" onclick="document.getElementById('chatIn').value=this.textContent;sendChat()">${q}</button>`).join("");
bubble("👋 Hi! I'm NOPA AI. Ask in English, Roman Bengali or Bengali — score, proofs, wallet, chains, social, AI, safety, sob bisoye bistarito answer dibo. / সব বিষয়ে বিস্তারিত উত্তর দিবো।",0);

// Home mascot: click -> speech bubble + voice + mukh/hat/soril sync animation
let mascotTimer=null,mascotMouthTimer=null;
function mascotSpeak(){const msg="Hi i am Novel p, welcome to Nopa, proof your Web3 Score. I hope you are real human.";
const bub=$("mascotBubble"),btn=$("mascotBtn");bub.textContent=msg;bub.hidden=false;btn.classList.add("talking");
clearTimeout(mascotTimer);clearInterval(mascotMouthTimer);
// mukh movement: syllable moto open-close (voice boundary ele aro sync pulse)
const mouth=btn.querySelector(".mmouth");
mascotMouthTimer=setInterval(()=>{if(mouth)mouth.style.setProperty("--mouth",(0.25+Math.random()*1.15).toFixed(2))},165);
const startedAt=Date.now();let stopped=false;
const stop=()=>{if(stopped)return;const wait=3400-(Date.now()-startedAt);if(wait>0){setTimeout(stop,wait);return}stopped=true;btn.classList.remove("talking");clearInterval(mascotMouthTimer);if(mouth)mouth.style.setProperty("--mouth",".25");
mascotTimer=setTimeout(()=>{bub.hidden=true},3500)};
try{if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(msg);u.lang="en-US";u.rate=.95;u.pitch=1.1;
const v=speechSynthesis.getVoices().find(x=>/^en[-_]/i.test(x.lang));if(v)u.voice=v;
u.onboundary=()=>{if(mouth)mouth.style.setProperty("--mouth","1.45")};u.onend=stop;u.onerror=stop;speechSynthesis.speak(u);
mascotTimer=setTimeout(stop,9000)}else mascotTimer=setTimeout(stop,5000)}catch(e){mascotTimer=setTimeout(stop,5000)}}
