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
const PAGES=[["home","🏠","Home","Introduction"],["identity","🪪","Identity","Wallet & passport"],["proofs","🛡️","Proofs","Verify & earn score"],["score","⭐","Score","Level & badges"],["login","🔐","Login","Sign up / connect"],["profile","👤","Profile","Your NOPA profile"],["settings","⚙️","Settings","Social accounts"],["help","💬","Help","Live chat AI"],["about","ℹ️","About","What is NOPA"]];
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
document.querySelectorAll("#menu button.nav").forEach(b=>b.classList.toggle("on",b.dataset.page===id));
closeMenu();history.replaceState(null,"","#"+id);window.scrollTo({top:0,behavior:"smooth"})}
$("menu").innerHTML=`<div class="mhead"><div><b>NOPA</b><small>Menu</small></div><button class="mclose" id="menuClose" aria-label="Close menu">✕</button></div>`+PAGES.map(p=>`<button class="nav" data-page="${p[0]}" onclick="go('${p[0]}')"><span class="mi">${p[1]}</span><span>${p[2]}<small>${p[3]}</small></span></button>`).join("")+`<div class="mfoot">
<img class="logoimg menu" src="logo.webp" alt="NOPA logo" style="margin:0 auto 2px;display:block"><div class="by">by Novelp99</div>
<div class="mlinks"><a href="https://github.com/Habib54y" target="_blank" rel="noopener">GitHub<br>Habib54y</a>
<a href="https://x.com/Novelp99" target="_blank" rel="noopener">𝕏<br>@Novelp99</a></div></div>`;
function openMenu(){$("menu").hidden=false;requestAnimationFrame(()=>{$("menu").classList.add("open");$("scrim").classList.add("on")});$("dotsBtn").setAttribute("aria-expanded","true")}
function closeMenu(){$("menu").classList.remove("open");$("scrim").classList.remove("on");$("dotsBtn").setAttribute("aria-expanded","false");setTimeout(()=>{if(!$("menu").classList.contains("open"))$("menu").hidden=true},330)}
$("dotsBtn").onclick=e=>{e.stopPropagation();$("menu").classList.contains("open")?closeMenu():openMenu()};
$("menuClose").onclick=closeMenu;$("scrim").onclick=closeMenu;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
$("catChips").innerHTML=CATS.map(c=>`<button class="chip${c===cat?" on":""}" onclick="setCat('${c}')">${c}</button>`).join("");
function setCat(c){cat=c;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x.textContent===c));renderProofs()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CATMETA={Exchange:["🔁","Exchange accounts"],Wallet:["👛","Wallet • multi-chain"],Social:["🌐","Social reputation"],AI:["🤖","AI accounts"],Other:["🛂","More proofs"]};
function proofCard(p){return `
<div class="card proof ${S.proofs[p.id]?"done":""}"><div class="ico">${p.ico}</div>
<div class="meta"><h3>${p.name}</h3><small>${p.desc}${S.proofs[p.id]?" • ✅ Connected":""}</small></div>
<div><div class="pts">+${p.pts}</div><button class="verify" onclick="openProof('${p.id}')">${S.proofs[p.id]?"Connected ✓":S.account?"Connect":"🔐 Login to Connect"}</button></div></div>`}
function renderProofs(){const cats=cat==="All"?CATS.slice(1):[cat];
$("proofGrid").innerHTML=cats.map(c=>{const list=PROOFS.filter(p=>p.cat===c);
const done=list.filter(p=>S.proofs[p.id]).length;
return `<div class="catsec"><div class="cathead"><span>${CATMETA[c][0]} ${c}</span><small>${CATMETA[c][1]} • ${done}/${list.length} connected</small><span class="line"></span></div>
<div class="grid">${list.map(proofCard).join("")}</div></div>`}).join("")}
let pendingConnect=false;
function needLogin(){if(S.account)return false;toast("🔐 Age login koro — login chara connect hobe na");go("login");return true}
function openProof(id){if(needLogin())return;current=PROOFS.find(p=>p.id===id);pendingConnect=false;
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
pendingPhoto=null;if(S.account){S.account.name=S.profile.name||S.account.name;if(user)S.account.user=user}
save();render();renderAccount();$("profileForm").hidden=true;toast("Profile saved ✅")};
$("resetBtn").onclick=()=>{if(confirm("Reset NOPA score and proofs on this device?")){S={proofs:{},profile:{}};save();render();toast("Reset done")}};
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
renderProofs();try{renderSettings()}catch(e){}}
render();go((location.hash||"#home").slice(1));


// NOPA account: wallet login + local username signup + social connect (honest local v1)
S.account=S.account||null;S.social=S.social||{};
const SOCIAL={google:["Google","https://accounts.google.com"],x:["X","https://x.com/login"],github:["GitHub","https://github.com/login"]};
function renderAccount(){const a=S.account,el=$("accountState");if(!el)return;
el.innerHTML=a?`<div class="ico">✅</div><h3>Logged in as ${esc(a.name||a.user||"NOPA user")}</h3><p>${a.user?"@"+esc(a.user.replace(/^@/,""))+" • ":""}${a.method==="wallet"?"Wallet login":a.method==="username"?"Username account":"Connected account"}${S.wallet?"<br>👛 "+esc(S.wallet.slice(0,6)+"…"+S.wallet.slice(-4)):""}<br>⭐ Score ${score()}/1000 • ${level(score())[1]}</p><br><button class="btn ghost" id="logoutBtn">Logout</button>`
:`<div class="ico">👋</div><h3>Not logged in yet</h3><p>Create your free NOPA account below — wallet, username, or Google / X / GitHub.</p>`;
const lo=$("logoutBtn");if(lo)lo.onclick=()=>{S.account=null;save();render();renderProofs();renderAccount();toast("Logged out 👋")};
$("socialState").innerHTML=Object.keys(SOCIAL).map(k=>`<p style="color:var(--mut);font-size:13px;margin:4px 0">${S.social[k]?"✅":"⚪"} ${SOCIAL[k][0]} ${S.social[k]?"connected":"not connected"}</p>`).join("")}
function setAccount(a){S.account=a;if(a.name)S.profile.name=a.name;if(a.user)S.profile.user=a.user.startsWith("@")?a.user:"@"+a.user;save();render();renderProofs();renderAccount()}
$("walletLoginBtn").onclick=async()=>{if(!window.ethereum){toast("No wallet app found — open NOPA in your wallet browser");return}
try{const acc=await window.ethereum.request({method:"eth_requestAccounts"});S.wallet=acc[0];
setAccount({method:"wallet",name:S.profile.name||"Wallet User",user:S.profile.user||"",wallet:acc[0],at:Date.now()});
toast("Wallet login success ✅")}catch(e){toast("Wallet login cancelled")}};
$("signupBtn").onclick=()=>{const name=$("suName").value.trim(),user=$("suUser").value.trim().replace(/^@/,"").toLowerCase();
if(user.length<3){toast("Username minimum 3 characters");return}
if(!/^[a-z0-9_.-]+$/.test(user)){toast("Username: letters, numbers, _ . - only");return}
setAccount({method:"username",name:name||user,user,at:Date.now()});toast("Account created 🎉 Welcome @"+user)};
$("loginBtn").onclick=()=>{const user=$("liUser").value.trim().replace(/^@/,"").toLowerCase();
if(!S.account||S.account.user!==user){toast("Username not found on this device — sign up first");return}
toast("Welcome back @"+user+" 👋");renderAccount()};
document.querySelectorAll("[data-social]").forEach(b=>b.onclick=()=>{const k=b.dataset.social;
window.open(SOCIAL[k][1],"_blank","noopener");
b.textContent="✓ I logged in on "+SOCIAL[k][0]+" — Confirm";
b.onclick=()=>{S.social[k]=true;if(k==="x")S.proofs.x=S.proofs.x||"Connected via X login";if(k==="github")S.proofs.github=S.proofs.github||"Connected via GitHub login";
setAccount({method:k,name:S.profile.name||SOCIAL[k][0]+" User",user:S.profile.user||"",at:Date.now()});
toast(SOCIAL[k][0]+" connected ✅");render()}});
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
<div class="connlist">${connected.length?connected.map(p=>`<span>${p.ico} ${p.name} ✅ +${p.pts}</span>`).join(""):`<span style="border-color:var(--line);background:#ffffff10;color:var(--mut)">No social account connected yet</span>`}</div>`;
grid.innerHTML=SETTINGS_SOCIAL.map(p=>{const on=!!S.proofs[p.id],pend=pendingSocial===p.id;
return `<div class="card socrow ${on?"done":""}"><div class="ico">${p.ico}</div>
<div class="meta"><h3>${p.name}</h3><small>${p.desc}${on?" • ✅ Connected":" • Not connected"}</small></div>
<div style="text-align:right"><div class="pts">+${p.pts}</div>
${on?`<button class="disc" onclick="disconnectSocial('${p.id}')">Disconnect</button>`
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
if(has("proof","stamp","verify","ki ki","ache","প্রুফ","কী কী","আছে"))return T(
`🛡️ NOPA has ${PROOFS.length} proofs in 5 categories:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nTotal possible: 1000. Open ⋮ → Proofs, pick a category bag and tap Connect.`,
`🛡️ NOPA te ${PROOFS.length} ta proof, 5 category te vag kora:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nMot 1000 score. ⋮ → Proofs e giye category bag theke Connect chap dao.`,
`🛡️ NOPA-তে ${PROOFS.length}টি প্রুফ, ৫টি ক্যাটাগরিতে ভাগ করা:\n• 🔁 Exchange: Binance +50, Bybit +40, OKX +40, Coinbase +40, KuCoin +30\n• 👛 Wallet: Ethereum +60, Base +50, BNB Chain +40, Polygon +40, Arbitrum +40, Solana +40, ENS +30\n• 🌐 Social: X +50, GitHub +50, Discord +40, Telegram +40, YouTube +30\n• 🤖 AI: ChatGPT +40, Gemini +30, Claude +30, AI Agent +40\n• 🛂 Other: Email +30, Gitcoin Passport +50, Primus +50, Domain +30\n\nমোট ১০০০ স্কোর। ⋮ → Proofs-এ গিয়ে ক্যাটাগরি থেকে Connect চাপ দিন।`);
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
