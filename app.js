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
const PAGES=[["home","🏠","Home","Introduction"],["identity","🪪","Identity","Wallet & passport"],["proofs","🛡️","Proofs","Verify & earn score"],["score","⭐","Score","Level & badges"],["profile","👤","Profile","Your NOPA profile"],["help","💬","Help","Live chat AI"],["about","ℹ️","About","What is NOPA"]];
const CATS=["All","Exchange","Wallet","Social","AI","Other"];
const PROOFS=[
["binance","Exchange","🟡","Binance Account",50,"Exchange account proof"],["bybit","Exchange","⚫","Bybit Account",40,"Exchange account proof"],
["okx","Exchange","⬛","OKX Account",40,"Exchange account proof"],["coinbase","Exchange","🔵","Coinbase Account",40,"Exchange account proof"],
["kucoin","Exchange","🟢","KuCoin Account",30,"Exchange account proof"],
["eth","Wallet","⟠","Ethereum Wallet",60,"Mainnet wallet proof"],["base","Wallet","🔵","Base Wallet",50,"Base network proof"],
["bnb","Wallet","🟡","BNB Chain Wallet",40,"BNB Chain proof"],["polygon","Wallet","🟣","Polygon Wallet",40,"Polygon proof"],
["arbitrum","Wallet","🔷","Arbitrum Wallet",40,"Arbitrum proof"],["solana","Wallet","◎","Solana Wallet",40,"Solana proof"],
["ens","Wallet","🧭","ENS / Name",30,"Onchain name proof"],
["x","Social","𝕏","X (Twitter)",50,"Social identity proof"],["github","Social","🐙","GitHub",50,"Builder proof"],
["discord","Social","💬","Discord",40,"Community proof"],["telegram","Social","✈️","Telegram",40,"Community proof"],
["youtube","Social","▶️","YouTube",30,"Creator proof"],
["chatgpt","AI","🤖","ChatGPT / OpenAI",40,"AI account proof"],["gemini","AI","✨","Google Gemini",30,"AI account proof"],
["claude","AI","🧠","Claude AI",30,"AI account proof"],["agent","AI","🛰️","AI Agent Activity",40,"Agent proof"],
["email","Other","📧","Email Verified",30,"Contact proof"],["passport","Other","🛂","Gitcoin Passport",50,"Personhood proof"],
["primus","Other","🛡️","Primus Proof",50,"zkTLS-style proof"],["domain","Other","🌍","Own Domain / Site",30,"Web proof"]
].map(a=>({id:a[0],cat:a[1],ico:a[2],name:a[3],pts:a[4],desc:a[5]}));
const URLS={"binance": "https://www.binance.com", "bybit": "https://www.bybit.com", "okx": "https://www.okx.com", "coinbase": "https://www.coinbase.com", "kucoin": "https://www.kucoin.com", "x": "https://x.com", "github": "https://github.com/login", "discord": "https://discord.com/login", "telegram": "https://web.telegram.org", "youtube": "https://www.youtube.com", "chatgpt": "https://chatgpt.com", "gemini": "https://gemini.google.com", "claude": "https://claude.ai", "agent": "https://platform.openai.com", "email": "https://mail.google.com", "passport": "https://passport.gitcoin.co", "primus": "https://app.primuslabs.xyz", "domain": "https://dash.cloudflare.com"};
const CHAINS={"eth": "0x1", "base": "0x2105", "bnb": "0x38", "polygon": "0x89", "arbitrum": "0xa4b1", "ens": "0x1"};
PROOFS.forEach(p=>{p.url=URLS[p.id]||null;p.chain=CHAINS[p.id]||null});
const LEVELS=[[0,"Newcomer"],[100,"Verified Human"],[250,"Web3 Citizen"],[450,"Proof Master"],[650,"Identity Elite"],[850,"NOPA Legend"]];
const BADGES=[["🌱","First Proof",1],["🛡️","5 Proofs",5],["⭐","Score 250",0,250],["🔥","Score 500",0,500],["👑","Score 850",0,850],["🏆","All Categories",0,0,1]];
let S=JSON.parse(localStorage.getItem("nopa")||"{}");S.proofs=S.proofs||{};S.profile=S.profile||{};
let cat="All",current=null;const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem("nopa",JSON.stringify(S));
const score=()=>PROOFS.reduce((t,p)=>t+(S.proofs[p.id]?p.pts:0),0);
const level=s=>{let l=LEVELS[0];for(const x of LEVELS)if(s>=x[0])l=x;return l};
function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;setTimeout(()=>t.hidden=true,2600)}
function go(id){if(!PAGES.some(p=>p[0]===id))id="home";
document.querySelectorAll(".page").forEach(p=>p.classList.toggle("on",p.id==="page-"+id));
document.querySelectorAll("#menu button").forEach(b=>b.classList.toggle("on",b.dataset.page===id));
$("menu").hidden=true;history.replaceState(null,"","#"+id);window.scrollTo({top:0,behavior:"smooth"})}
$("menu").innerHTML=PAGES.map(p=>`<button data-page="${p[0]}" onclick="go('${p[0]}')"><span style="font-size:22px">${p[1]}</span><span>${p[2]}<small>${p[3]}</small></span></button>`).join("");

$("menu").innerHTML+=`<div style="border-top:1px solid #262a52;margin-top:8px;padding:14px 10px 6px;text-align:center">
<img class="logoimg menu" src="logo.webp" alt="NOPA logo" style="margin:0 auto 4px;display:block"><div style="color:#a7aed6;font-size:12px;margin:4px 0 10px">by Novelp99</div>
<a href="https://github.com/Habib54y" target="_blank" rel="noopener" style="display:block;padding:10px;border:1px solid #262a52;border-radius:12px;font-weight:900;margin-bottom:8px">GitHub • Habib54y</a>
<a href="https://x.com/Novelp99" target="_blank" rel="noopener" style="display:block;padding:10px;border:1px solid #262a52;border-radius:12px;font-weight:900">𝕏 • @Novelp99</a></div>`;
$("dotsBtn").onclick=e=>{e.stopPropagation();$("menu").hidden=!$("menu").hidden};
document.addEventListener("click",e=>{if(!$("menu").contains(e.target))$("menu").hidden=true});
$("catChips").innerHTML=CATS.map(c=>`<button class="chip${c===cat?" on":""}" onclick="setCat('${c}')">${c}</button>`).join("");
function setCat(c){cat=c;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x.textContent===c));renderProofs()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CATMETA={Exchange:["🔁","Exchange accounts"],Wallet:["👛","Wallet • multi-chain"],Social:["🌐","Social reputation"],AI:["🤖","AI accounts"],Other:["🛂","More proofs"]};
function proofCard(p){return `
<div class="card proof ${S.proofs[p.id]?"done":""}"><div class="ico">${p.ico}</div>
<div class="meta"><h3>${p.name}</h3><small>${p.desc}${S.proofs[p.id]?" • ✅ Connected":""}</small></div>
<div><div class="pts">+${p.pts}</div><button class="verify" onclick="openProof('${p.id}')">${S.proofs[p.id]?"Connected ✓":"Connect"}</button></div></div>`}
function renderProofs(){const cats=cat==="All"?CATS.slice(1):[cat];
$("proofGrid").innerHTML=cats.map(c=>{const list=PROOFS.filter(p=>p.cat===c);
const done=list.filter(p=>S.proofs[p.id]).length;
return `<div class="catsec"><div class="cathead"><span>${CATMETA[c][0]} ${c}</span><small>${CATMETA[c][1]} • ${done}/${list.length} connected</small><span class="line"></span></div>
<div class="grid">${list.map(proofCard).join("")}</div></div>`}).join("")}
let pendingConnect=false;
function openProof(id){current=PROOFS.find(p=>p.id===id);pendingConnect=false;
$("mTitle").textContent=current.ico+" Connect "+current.name;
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
$("mDisconnect").onclick=()=>{delete S.proofs[current.id];save();$("modal").hidden=true;render();toast("Disconnected — "+current.name)};
$("connectBtn").onclick=async()=>{if(!window.ethereum){toast("No wallet app found — open this page in your wallet browser");return}
try{const a=await window.ethereum.request({method:"eth_requestAccounts"});S.wallet=a[0];save();render();toast("Wallet connected ✅")}catch(e){toast("Wallet connection cancelled")}};
$("saveProfile").onclick=()=>{S.profile={name:$("nameIn").value.trim(),user:$("userIn").value.trim(),bio:$("bioIn").value.trim()};save();render();toast("Profile saved ✅")};
$("resetBtn").onclick=()=>{if(confirm("Reset NOPA score and proofs on this device?")){S={proofs:{},profile:{}};save();render();toast("Reset done")}};
$("shareBtn").onclick=async()=>{const txt=`🪪 My NOPA Identity Score: ${score()}/1000 (${level(score())[1]})\n🛡️ Proofs: ${Object.keys(S.proofs).length}\nWelcome to NOPA 👉 https://habib54y.github.io/nopa/`;
try{await navigator.clipboard.writeText(txt);toast("Score card copied ✅")}catch(e){prompt("Copy your score card:",txt)}};
function render(){const s=score(),lv=level(s);
document.querySelectorAll(".scoreVal").forEach(e=>e.textContent=s);
document.querySelectorAll(".levelVal").forEach(e=>e.textContent=lv[1]);
$("scoreBar").style.width=(s/10)+"%";$("gaugeArc").style.strokeDashoffset=267-(267*s/1000);
const next=LEVELS.find(x=>x[0]>s);$("nextLevel").textContent=next?`${next[0]-s} points to ${next[1]}`:"Max level reached 👑";
$("walletState").textContent=S.wallet?"Connected: "+S.wallet.slice(0,6)+"…"+S.wallet.slice(-4):"No wallet connected yet.";
$("pWallet").textContent=S.wallet?S.wallet.slice(0,6)+"…"+S.wallet.slice(-4):"—";
$("pName").textContent=S.profile.name||S.profile.user||"—";
$("pProofs").textContent=Object.keys(S.proofs).length+" / "+PROOFS.length;
$("nameIn").value=S.profile.name||"";$("userIn").value=S.profile.user||"";$("bioIn").value=S.profile.bio||"";
$("catScores").innerHTML=CATS.slice(1).map(c=>{const tot=PROOFS.filter(p=>p.cat===c).reduce((t,p)=>t+p.pts,0);
const got=PROOFS.filter(p=>p.cat===c&&S.proofs[p.id]).reduce((t,p)=>t+p.pts,0);
return `<div class="card" style="margin-bottom:10px"><b>${c}</b> <span style="float:right">${got}/${tot}</span><div class="bar"><i style="width:${tot?got/tot*100:0}%"></i></div></div>`}).join("");
const catsDone=new Set(PROOFS.filter(p=>S.proofs[p.id]).map(p=>p.cat)).size;
$("badgeGrid").innerHTML=BADGES.map(b=>{const un=b[4]?catsDone>=5:(b[3]?s>=b[3]:Object.keys(S.proofs).length>=b[2]);
return `<div class="card badge ${un?"un":""}"><div class="ico">${b[0]}</div><h3>${b[1]}</h3><p>${un?"Unlocked ✅":"Locked"}</p></div>`}).join("");
renderProofs()}
render();go((location.hash||"#home").slice(1));

// NOPA Help live chat (local rule-based AI)
const QUICK=["How to increase score?","What proofs are there?","How to connect wallet?","Which chains supported?","Social proofs?","AI proofs?","Is it safe?"];
function bubble(txt,me){const d=document.createElement("div");
d.style.cssText=`max-width:86%;padding:12px 14px;border-radius:18px;line-height:1.55;white-space:pre-line;${me?"align-self:flex-end;background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;border-bottom-right-radius:6px":"align-self:flex-start;background:#ffffff12;border:1px solid #262a52;border-bottom-left-radius:6px"}`;
d.textContent=txt;$("chatBox").appendChild(d);$("chatBox").scrollTop=1e9}
function nopaAI(q){q=q.toLowerCase();const s=score();
const has=(...w)=>w.some(x=>q.includes(x));
if(has("score","point","increase","barab","level"))return `⭐ Your Identity Score is ${s}/1000 (${level(s)[1]}).\nConnect proofs in ⋮ → Proofs to increase it. Biggest proofs: Ethereum wallet +60, Binance/X/GitHub +50 each. Levels: Newcomer → Verified Human (100) → Web3 Citizen (250) → Proof Master (450) → Identity Elite (650) → NOPA Legend (850).`;
if(has("proof","stamp","verify","ki ki"))return `🛡️ NOPA has ${PROOFS.length} proofs in 5 categories:\n• Exchange: Binance, Bybit, OKX, Coinbase, KuCoin\n• Wallet: Ethereum, Base, BNB Chain, Polygon, Arbitrum, Solana, ENS\n• Social: X, GitHub, Discord, Telegram, YouTube\n• AI: ChatGPT, Gemini, Claude, AI Agent\n• Other: Email, Gitcoin Passport, Primus Proof, Domain\nOpen ⋮ → Proofs, pick a category and tap Connect — no handle typing, you log in on the official site.`;
if(has("wallet","connect","metamask","address"))return `👛 Go to ⋮ → Identity → Connect Wallet. NOPA only reads your public address — never your seed phrase or private key.\nThen connect each chain proof in ⋮ → Proofs → Wallet — Connect switches your wallet to that network.`;
if(has("chain","network","base","ethereum","solana","bnb","polygon","arbitrum"))return `⛓️ Supported chains: Ethereum (+60), Base (+50), BNB Chain (+40), Polygon (+40), Arbitrum (+40), Solana (+40), plus ENS name (+30). Each chain proof raises your multi-chain identity score.`;
if(has("social","twitter","x ","github","discord","telegram","youtube"))return `🌐 Social proofs: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30. They connect your public reputation to your NOPA passport. Connect in ⋮ → Proofs → Social (opens the official site to log in).`;
if(has("ai","chatgpt","gemini","claude","agent"))return `🤖 AI proofs: ChatGPT/OpenAI +40, Gemini +30, Claude +30, AI Agent Activity +40. NOPA includes AI because future identity = human + the AI agents they control. Connect in ⋮ → Proofs → AI.`;
if(has("exchange","binance","bybit","okx","coinbase","kucoin"))return `🔁 Exchange proofs: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30. They show you are a real market participant. Connect in ⋮ → Proofs → Exchange (opens the official site to log in).`;
if(has("safe","seed","private","password","hack","scam"))return `🔒 Safety first: NOPA NEVER asks for seed phrase, private key or password. Wallet connect only reads your public address. Your score and proofs stay in this browser (localStorage) in v1 — nothing is uploaded.`;
if(has("badge","legend","elite"))return `🏆 Badges: First Proof, 5 Proofs, Score 250, Score 500, Score 850, and All Categories. See them in ⋮ → Score. You have ${Object.keys(S.proofs).length} proofs so far.`;
if(has("share","card","post"))return `📣 Go to ⋮ → Identity → Copy Score Card, then paste it on X or anywhere. It shares your score, level and proof count.`;
if(has("reset","delete","clear"))return `♻️ Go to ⋮ → Profile → Reset Score to clear proofs and profile from this device.`;
if(has("who","owner","novelp","developer","banai","made"))return `👑 NOPA is built by Novelp99. X: @Novelp99 • GitHub: Habib54y. Links are in the footer with the mascot.`;
if(has("what is nopa","nopa ki","about","project"))return `🪪 NOPA is a Web3 identity & proof passport: exchange + multi-chain wallet + social + AI proofs in one Identity Score (0–1000) with levels and badges. Read the full introduction on Home.`;
if(has("hi","hello","salam","hey"))return `👋 Welcome to NOPA! Ask me about score, proofs, wallet, chains, social or AI proofs.`;
return `🤖 I can help with: score & levels, proofs, wallet connect, chains, exchange, social, AI proofs, badges, safety and sharing.\nTry a quick question below 👇`}
function sendChat(){const v=$("chatIn").value.trim();if(!v)return;bubble(v,1);$("chatIn").value="";
setTimeout(()=>bubble(nopaAI(v),0),350)}
$("chatSend").onclick=sendChat;
$("chatIn").addEventListener("keydown",e=>{if(e.key==="Enter")sendChat()});
$("quickQ").innerHTML=QUICK.map(q=>`<button class="chip" onclick="document.getElementById('chatIn').value=this.textContent;sendChat()">${q}</button>`).join("");
bubble("👋 Hi! I'm NOPA AI. Ask me anything about NOPA — score, proofs, wallet, chains, social or AI.",0);
