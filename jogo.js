{
/* Nomes de pessoas e cores aparecem sempre em caixa alta; o que foi digitado fica salvo como está. */
const up=s=>String(s).toLocaleUpperCase('pt-BR');
const C=[['verde','Verde','#17803d',1],['laranja','Laranja','#ff7a1a',0],['vermelho','Vermelho','#d42020',1],['rosa','Rosa','#ff86b9',0],['azul','Azul','#1f5fd0',1],['branco','Branco','#ffffff',0],['preto','Preto','#17181a',1],['cinza','Cinza','#8b9096',0],['prata','Prata','#ccd1d6',0],['amarelo','Amarelo','#ffd21f',0],['marrom','Marrom','#6b4226',1],['bege','Bege','#dcc7a0',0],['vinho','Vinho','#6d1229',1],['dourado','Dourado','#bd9840',0],['roxo','Roxo','#6b3fa0',1],['azulclaro','Azul-claro','#7cc7ee',0]]
 .map(([id,n,h,w])=>({id,n:up(n),h,i:w?'#fff':'#16181a'}));
const by=Object.fromEntries(C.map(c=>[c.id,c])),$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const sty=id=>`style="--c:${by[id].h};--i:${by[id].i}"`;
/* Cavalinho trucado: 'car' é a vista 3/4 dos cartões; 'side' é a lateral da cena da estrada */
const car=h=>`<g><path fill="#fff" d="M5 40L10 33L70 14L80 11C96 5 116 1 134 1L139 16V80L190 92V118L176 126L160 124L128 138C124 150 118 154 110 154L96 148L78 152L10 142L3 132V70L7 64z" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path fill="#101214" d="M78 100L140 88L189 94V112L172 122L150 121L120 134L112 148L96 143L79 146z"/><path fill="#24272a" d="M120 92L190 93V103L120 112z"/><path fill="#3a3e42" d="M136 89L176 90L186 94L140 96z"/><ellipse cx="187" cy="107" rx="6" ry="13" fill="#0d0e0f"/><ellipse cx="184" cy="108" rx="6" ry="13" fill="#1d1f21"/><ellipse cx="184" cy="108" rx="3.96" ry="8.58" fill="#8d959b"/><ellipse cx="184.6" cy="108" rx="3.3600000000000003" ry="7.409999999999999" fill="#d7dce0"/><ellipse cx="187.0" cy="109.6" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="185.8" cy="112.8" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="183.9" cy="113.2" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="182.4" cy="110.5" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="182.2" cy="106.4" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="183.4" cy="103.2" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="185.3" cy="102.8" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="186.8" cy="105.5" rx="0.4" ry="1.0" fill="#4b5156"/><ellipse cx="184.4" cy="108" rx="1.4" ry="3.1" fill="#6d757b"/><ellipse cx="184" cy="108" rx="0.8" ry="1.7" fill="#eef1f3"/><ellipse cx="173" cy="110" rx="8" ry="15" fill="#0d0e0f"/><ellipse cx="169" cy="111" rx="8" ry="15" fill="#1d1f21"/><ellipse cx="169" cy="111" rx="5.28" ry="9.9" fill="#8d959b"/><ellipse cx="169.6" cy="111" rx="4.48" ry="8.549999999999999" fill="#d7dce0"/><ellipse cx="172.8" cy="112.9" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="171.2" cy="116.6" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="168.6" cy="117.0" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="166.6" cy="113.9" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="166.4" cy="109.1" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="168.0" cy="105.4" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="170.6" cy="105.0" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="172.6" cy="108.1" rx="0.6" ry="1.1" fill="#4b5156"/><ellipse cx="169.4" cy="111" rx="1.9" ry="3.6" fill="#6d757b"/><ellipse cx="169" cy="111" rx="1.0" ry="2.0" fill="#eef1f3"/><path fill="#17191b" d="M157 101C158 93 163 91 170 91C178 91 181 95 182 101L178 100C176 96 164 96 161 103z"/><path fill="#b9c0c5" d="M131 99L151 97C157 98 157 120 151 122L131 126z"/><path fill="#f1f4f6" d="M131 102L152 100V105L131 108z"/><path fill="#7f888e" d="M131 119L153 116L151 122L131 126z"/><path stroke="#6a7278" stroke-width="1.6" fill="none" d="M138 98.5C141 106 141 117 138 124.5M147 97.5C150 105 150 115 147 122.5"/><path fill="${h}" d="M78 14C94 6 114 2 133 2L138 17L92 17z"/><path fill="#0000002e" d="M100 15C112 8 124 5 134 5L138 17z"/><path fill="#ffffff55" d="M78 14C94 6 114 2 133 2L134 4.5C116 5 98 9 84 15z"/><path fill="none" stroke="#0004" stroke-width="2" d="M78 14C94 6 114 2 133 2L138 17V93"/><path fill="${h}" d="M72 15C92 14 118 14 138 17V93L128 96C126 88 120 84 111 84C99 84 91 92 88 108L76 112z"/><path fill="#0000002b" d="M127 16L138 17V93L128 96C127 92 126 90 125 88z"/><path fill="#ffffff4d" d="M78 62L126 60V64L78 67z"/><path fill="#00000024" d="M78 80L124 76V82C119 78 103 78 96 86L78 92z"/><path fill="none" stroke="#0005" stroke-width="1" d="M80 24L111 22V60C111 70 108 78 98 85L80 92zM111 22L112 80"/><path fill="#15191c" d="M83 28L108 26V54L83 58z"/><path fill="#3f5a68" d="M85 30.5L106 28.5V52L85 55.5z"/><path fill="#8fb4c4" d="M90 30L98 29.200L88 55L85 55.5V45z"/><path fill="#15191c" d="M114 31L121 31.5C124 37 125 44 124 51L114 53z"/><path fill="#3f5a68" d="M115.5 33L120 33.300C122 38 123 44 122.5 49.5L115.5 51z"/><path fill="#17191b" d="M104 66L110 65V73L104 74.5z"/><path fill="#c8ced2" d="M105 68L109 67.300V69L105 69.800z"/><path fill="#1b1d1f" d="M80 108C84 90 96 80 111 80C124 80 130 90 131 104L127 106C125 94 120 88 111 88C99 88 93 98 92 118L80 122z"/><path fill="#26292c" d="M77 110L92 107V132L78 136z"/><path fill="#aab2b7" d="M78 114L91 111.5V115L78 118z"/><path fill="#c6ccd0" d="M78 129L94 126V130L79 135z"/><path fill="#ff9a1f" d="M86 119.5L90 118.800V122L86 122.700z"/><ellipse cx="116" cy="125" rx="15.5" ry="24" fill="#0d0e0f"/><ellipse cx="111" cy="126" rx="15.5" ry="24" fill="#1d1f21"/><ellipse cx="111" cy="126" rx="10.23" ry="15.84" fill="#8d959b"/><ellipse cx="111.6" cy="126" rx="8.680000000000001" ry="13.68" fill="#d7dce0"/><ellipse cx="117.8" cy="129.0" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="114.6" cy="134.9" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="109.7" cy="135.6" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="105.8" cy="130.7" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="105.4" cy="123.0" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="108.6" cy="117.1" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="113.5" cy="116.4" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="117.4" cy="121.3" rx="1.2" ry="1.8" fill="#4b5156"/><ellipse cx="111.4" cy="126" rx="3.7" ry="5.8" fill="#6d757b"/><ellipse cx="111" cy="126" rx="2.0" ry="3.1" fill="#eef1f3"/><path fill="#17191b" d="M9 42L74 22L77 62L6 69z"/><path fill="#3a5563" d="M12 45L71 27L73 58L10 64.5z"/><path fill="#7fa7b9" d="M12 45L38 37L24 63L10 64.5z"/><path fill="#7fa7b9" d="M46 34.700L53 32.600L41 61.300L34 62z"/><path stroke="#0c0e0f" stroke-width="1.5" stroke-linecap="round" d="M13 63L27 67M36 61L53 64"/><path fill="#202326" d="M4 40C6 34 9 31 14 29L68 13C73 12 76 14 76 18V27L72 28.5L70 22L10 42z"/><path fill="#5b6166" d="M9 34.5C11 32 13 31 16 30L68 14.800C71 14.200 73 15 74 17z"/><path fill="#ffc233" d="M22 31l7 -2v2.200l-7 2z"/><path fill="#ffc233" d="M38 26.2l7 -2v2.200l-7 2z"/><path fill="#ffc233" d="M54 21.5l7 -2v2.200l-7 2z"/><path fill="${h}" d="M5 69L77 61V113L5 106z"/><path fill="#0000001f" d="M5 69L77 61V113L5 106z"/><path fill="#ffffff1c" d="M52 64L77 61V113L54 111z"/><path fill="#15171a" d="M8 73L50 68.5V108L8 104z"/><path fill="${h}" d="M8 75.0L50 70.8v3.200L8 78.0z"/><path fill="#ffffff66" d="M8 75.0L50 70.8v1L8 76.0z"/><path fill="${h}" d="M8 81.6L50 78.3v3.200L8 84.6z"/><path fill="#ffffff66" d="M8 81.6L50 78.3v1L8 82.6z"/><path fill="${h}" d="M8 88.2L50 85.8v3.200L8 91.2z"/><path fill="#ffffff66" d="M8 88.2L50 85.8v1L8 89.2z"/><path fill="${h}" d="M8 94.8L50 93.3v3.200L8 97.8z"/><path fill="#ffffff66" d="M8 94.8L50 93.3v1L8 95.8z"/><path fill="${h}" d="M8 101.4L50 100.8v3.200L8 104.4z"/><path fill="#ffffff66" d="M8 101.4L50 100.8v1L8 102.4z"/><path fill="#0000004d" d="M66 72C69 78 70 94 67 104L61 103.5C63 94 63 82 61 72.5z"/><path fill="#17191b" d="M3 106L78 113.5V120L3 112z"/><path fill="${h}" d="M3 111L52 116L79 119V149C79 151 77 152 75 152L14 143C8 142 4 138 3.5 132z"/><path fill="#0000003a" d="M3.200 128L79 138V149C79 151 77 152 75 152L14 143C8 142 4 138 3.5 132z"/><path fill="#ffffff55" d="M3 111L79 119V121L3 113z"/><path fill="#101214" d="M50 118L76 121V132L52 129z"/><path fill="#fff3c4" d="M52 119.800L66 121.400V129.200L53.5 127.600z"/><path fill="#ff9a1f" d="M67.5 121.600L74.5 122.400V130.200L67.5 129.300z"/><ellipse cx="59" cy="124" rx="3.2" ry="3.4" fill="#fff"/><path fill="#fff3c4" d="M3.5 113.5L10 114.200V123L4 122z"/><path fill="#17191b" d="M16 118L42 121V130L17 126.5z"/><path fill="#17191b" d="M55 136L69 138V144L56 142z"/><ellipse cx="62" cy="140" rx="3" ry="2.4" fill="#fff3c4"/><path stroke="#101214" stroke-width="2.5" fill="none" d="M76 34L92 32M78 60L90 60"/><path fill="#1a1c1f" d="M83 34C84 32 86 31.5 88 31.5L98 32.5C100 33 101 34 101 36V55C101 58 99 60 96 60L86 61C84 61 83 60 83 58z"/><path fill="#4d545a" d="M85 36C85 34.5 86 34 87 34L91 34.300V58L87 58.5C86 58.5 85 58 85 57z"/></g>`;
const side=(h,s='')=>`<g ${s}><path fill="#fff" d="M64 -6C74 -14 86 -16 94 -15L98 -11L110 -8C113 -7 114 -5 114.5 -2L117 18V40H64zM2 30H66V44H2z" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path fill="#101214" d="M3 34H112V43H3z"/><path fill="#26292c" d="M2 31H70V39H2z"/><path fill="#3a3e42" d="M2 33C3 28 37 28 40 33z"/><rect x="42" y="30" width="21" height="13" rx="4" fill="#c3cacf"/><rect x="42" y="32" width="21" height="3" fill="#f1f4f6"/><path fill="${h}" d="M64 -6C74 -14 86 -16 94 -15L98 -11L110 -8C113 -7 114 -5 114.5 -2L117 18V40H64z"/><path fill="#00000030" d="M64 26H117.700L117 40H64z"/><path fill="#ffffff55" d="M64 -6C74 -14 86 -16 94 -15L97 -12C86 -12 74 -8 66 -2H64z"/><path fill="#00000026" d="M64 -4H72V40H64z"/><path fill="#26343d" d="M88 -2H107L111 14H88z"/><path fill="#8fb4c4" d="M91 0H98L94 12H91z"/><path fill="#26343d" d="M76 0H84V13H76z"/><path stroke="#0005" stroke-width="1" fill="none" d="M86 -5V34M111 16V30"/><rect x="88" y="18" width="6" height="2" rx="1" fill="#0008"/><rect x="108" y="-3" width="4" height="14" rx="2" fill="#17191b"/><rect x="106" y="-9" width="10" height="3" rx="1.5" fill="#17191b"/><rect x="113" y="30" width="5" height="5" rx="1.5" fill="#fff3c4"/><path fill="#1b1d1f" d="M83 43C83 30 109 30 109 43z"/><ellipse cx="96" cy="43" rx="9" ry="9" fill="#1b1c1e"/><ellipse cx="96" cy="43" rx="5.4" ry="5.4" fill="#c3c8cc"/><ellipse cx="96" cy="43" rx="2.2" ry="2.2" fill="#6d757b"/><ellipse cx="12" cy="43" rx="9" ry="9" fill="#1b1c1e"/><ellipse cx="12" cy="43" rx="5.4" ry="5.4" fill="#c3c8cc"/><ellipse cx="12" cy="43" rx="2.2" ry="2.2" fill="#6d757b"/><ellipse cx="31" cy="43" rx="9" ry="9" fill="#1b1c1e"/><ellipse cx="31" cy="43" rx="5.4" ry="5.4" fill="#c3c8cc"/><ellipse cx="31" cy="43" rx="2.2" ry="2.2" fill="#6d757b"/></g>`;
const K='corestrada.v1',load=()=>{try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}};
let S=Object.assign({set:{people:[],pal:[],pick:[],mode:0,x:5,fix:0,trip:'',ini:{}},cur:null,games:[],cfg:{vib:1}},load()||{});
/* Até a 1.4 o padrão era 10 e não havia cores fixas: quem estava no padrão antigo passa para 5. */
if(S.set.fix===undefined){S.set.fix=0;if(S.set.x===10)S.set.x=5}
let mem=null;const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){mem=1}};
const shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* Um ciclo: c rodadas em que cada vaga recebe cada cor exatamente uma vez.
   Vagas além dos jogadores são "fantasmas": garantem que sempre exista solução. */
function match(opts,c){const own=Array(c).fill(-1);
 const tr=(p,seen)=>{for(const k of opts[p]){if(seen[k])continue;seen[k]=1;if(own[k]<0||tr(own[k],seen)){own[k]=p;return true}}return false};
 for(const p of shuf([...Array(c).keys()]))if(!tr(p,{}))return null;
 const r=[];own.forEach((p,k)=>r[p]=k);return r}
function cycle(c,prev,first){const used=Array.from({length:c},()=>({})),out=[];
 for(let r=0;r<c;r++){const row=r==0&&first?first:match(used.map((u,p)=>shuf([...Array(c).keys()]).filter(k=>!u[k]&&!(r==0&&prev&&prev[p]===k))),c);
  row.forEach((k,p)=>used[p][k]=1);out.push(row)}return out}

const newId=()=>'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const g=()=>S.cur,round=G=>G.fix?0:Math.floor(G.log.length/G.x);
function rowAt(G,r){while(G.rows.length<=r)G.rows.push(...cycle(G.pal.length,G.rows[G.rows.length-1]));return G.rows[r]}
const colorOf=(G,p,r=round(G))=>G.pal[rowAt(G,r)[p]];
const score=G=>G.people.map((_,p)=>G.log.filter(l=>l[0]===p).length);

const TABS=['home','hist','geral','mais'];let view;
const show=v=>{view=v;for(const i of['setup','game',...TABS])$(i).hidden=i!==v;$('tabs').hidden=!TABS.includes(v);
 for(const b of $('tabs').querySelectorAll('button'))b.dataset.go===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
 scrollTo(0,0);({home:drawHome,setup:drawSetup,game:drawGame,hist:drawHist,geral:drawGeral,mais:drawMais})[v]()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;if(b.dataset.go==='setup'&&S.cur)return busy();show(b.dataset.go)});
const vib=p=>{try{S.cfg.vib&&navigator.vibrate&&navigator.vibrate(p)}catch(_){}};
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const day=t=>new Date(+t).toLocaleDateString('pt-BR');

/* ---- início ---- */
const HOW='<ol class="how"><li><span>Adicione as pessoas e as cores da partida.</span></li><li><span>Passou um veículo da sua cor? Toque no seu cartão e marque 1 ponto.</span></li><li><span>As cores trocam a cada 5 pontos. Dá para mudar o intervalo ou deixar as cores fixas.</span></li><li><span>Finalize a partida para ver o pódio. O placar vai para o histórico e o ranking.</span></li></ol>';
function drawHome(){const G=S.cur,L=S.games,R=L[0];let h='';
 if(G){const k=ranking({people:G.people,sc:score(G)}),n=G.log.length;h+=`<section class="box live"><p>Partida em andamento</p><h2>${esc(G.trip||day(G.t))}</h2><p>${n?pl(n,'ponto','pontos')+', '+(k[1]&&k[1][2]===1?'empate na liderança':esc(k[0][0])+' na frente'):'Ninguém pontuou ainda'}</p><button class="go" data-go="game">Continuar partida</button></section>`}
 h+=`<button class="big ${G?'line':'go'}" data-go="setup">Nova partida</button>`;
 if(R){h+=`<section class="box"><div class="hd"><h2>Última partida</h2><button data-go="hist">Ver todas</button></div><p class="sub">${R.trip?esc(R.trip)+', ':''}${day(R.t)}</p>${podium(R)}</section>`;
  h+=`<section class="box nums"><div><b>${L.length}</b><span class="sub">${L.length===1?'partida':'partidas'}</span></div><div><b>${L.reduce((a,r)=>a+r.sc.reduce((x,y)=>x+ +y,0),0)}</b><span class="sub">pontos</span></div><div><b>${geral().length}</b><span class="sub">jogadores</span></div></section>`}
 else h+=`<section class="box"><h2 style="margin-bottom:14px">Como jogar</h2>${HOW}</section>`;
 $('hbody').innerHTML=h}
const busy=()=>dlg(`<div class="dh"><h2 id="dt">Já existe uma partida</h2></div><div class="db"><p>O que fazer com a partida em andamento?</p><button class="go" data-a="cont">Continuar a partida</button>${S.cur.log.length?'<button class="line" data-a="finish">Finalizar e salvar</button>':''}<button class="line" data-a="leave">Descartar e criar outra</button></div>`);

/* ---- ranking geral: junta a mesma pessoa mesmo que mude acento ou maiúscula ---- */
const key=p=>up(p).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function geral(by=0){const m=new Map();
 for(const R of S.games)for(const[p,s,pos]of ranking(R)){const k=key(p),o=m.get(k)||{n:p,w:0,g:0,s:0};o.g++;o.s+=s;if(pos===1&&s>0)o.w++;m.set(k,o)}
 const c=by?(a,b)=>b.s-a.s||b.w-a.w:(a,b)=>b.w-a.w||b.s-a.s,L=[...m.values()].sort(c);
 L.forEach(o=>o.pos=1+L.filter(q=>c(q,o)<0).length);return L}
let rby=0;
function drawGeral(){const L=geral(rby);$('r0').setAttribute('aria-pressed',!rby);$('r1').setAttribute('aria-pressed',!!rby);$('rseg').hidden=!L.length;
 $('rcount').textContent=S.games.length?pl(S.games.length,'partida','partidas'):'';
 $('rlist').innerHTML=L.length?L.map(o=>`<article class="box pl">${o.pos<4&&o.s>0?medal(o.pos):`<i>${o.pos}º</i>`}<div><h2>${esc(o.n)}</h2><p class="sub">${pl(o.g,'partida','partidas')}, ${rby?pl(o.w,'vitória','vitórias'):pl(o.s,'ponto','pontos')}</p></div><div><b>${rby?o.s:o.w}</b><span class="sub">${rby?(o.s===1?'ponto':'pontos'):o.w===1?'vitória':'vitórias'}</span></div></article>`).join('')
 :`<div class="box empty">${cup}<h2>O ranking começa na primeira partida</h2><p class="sub">Vitórias e pontos de todas as viagens aparecem aqui.</p><button class="go" data-go="setup">Nova partida</button></div>`}
$('r0').onclick=()=>{rby=0;drawGeral()};$('r1').onclick=()=>{rby=1;drawGeral()};
function drawMais(){$('vib').setAttribute('aria-checked',!!S.cfg.vib)}
$('vib').onclick=()=>{S.cfg.vib=S.cfg.vib?0:1;save();drawMais();vib(35)};
$('help').onclick=()=>dlg(`<div class="dh"><h2 id="dt">Como jogar</h2></div><div class="db">${HOW}<button class="go" data-a="close">Entendi</button></div>`);

/* ---- preparação ---- */
/* Uma cor por jogador. Sobrou: sai primeiro a que o app marcou sozinho, depois a escolhida há mais tempo. */
function trim(){const s=S.set;s.pick=(s.pick||[]).filter(c=>s.pal.includes(c));while(s.pal.length>s.people.length){const k=s.pal.findIndex(c=>!s.pick.includes(c));s.pal.splice(k<0?0:k,1)}}
function fill(){const s=S.set;trim();for(const c of C)if(s.pal.length<s.people.length&&!s.pal.includes(c.id))s.pal.push(c.id)}
function fixIni(){const s=S.set,free=s.pal.slice(),n={};
 for(const p of s.people){const c=s.ini[p];if(free.includes(c)){n[p]=c;free.splice(free.indexOf(c),1)}}
 for(const p of s.people)if(!n[p]&&free.length)n[p]=free.shift();s.ini=n}
function problem(){const s=S.set;return s.people.length<2?(s.people.length?'Falta mais uma pessoa':'Adicione as pessoas'):s.pal.length<s.people.length?'Marque mais '+(s.people.length-s.pal.length)+(s.people.length-s.pal.length>1?' cores':' cor'):''}
function drawSetup(){const s=S.set;trim();fixIni();save();
 $('people').innerHTML=s.people.map((p,i)=>`<li><b>${esc(up(p))}</b>${s.mode&&s.ini[p]?`<select data-p="${i}" id="sel${i}" aria-label="Cor inicial de ${esc(p)}" style="background:${by[s.ini[p]].h};color:${by[s.ini[p]].i}">${s.pal.map(c=>`<option value="${c}" style="background:#fff;color:#16181a"${c===s.ini[p]?' selected':''}>${by[c].n}</option>`).join('')}</select>`:''}<button data-x="${i}" aria-label="Remover ${esc(p)}">×</button></li>`).join('');
 $('pal').innerHTML=C.map(c=>{const on=s.pal.includes(c.id);return`<button id="c-${c.id}" data-c="${c.id}" ${sty(c.id)} aria-pressed="${on}">${c.n}<span aria-hidden="true">${on?'✓':''}</span></button>`}).join('');
 const np=s.people.length;$('pal').hidden=np<2;$('palinfo').textContent=np<2?'Adicione as pessoas primeiro: é uma cor para cada uma.':np+' jogadores, '+np+' cores. Toque nas que vocês querem; as outras saem sozinhas.';
 $('m0').setAttribute('aria-pressed',!s.mode);$('m1').setAttribute('aria-pressed',!!s.mode);
 $('f0').setAttribute('aria-pressed',!s.fix);$('f1').setAttribute('aria-pressed',!!s.fix);$('stepx').hidden=!!s.fix;
 $('fixp').textContent=s.fix?'Cada um fica com a mesma cor até o fim.':'As cores embaralham conforme a soma dos pontos de todo mundo.';
 $('inih').textContent=s.fix?'Cor de cada um':'Cor inicial de cada um';$('inip').textContent=s.fix?'Vale para a partida inteira.':'Depois disso o jogo embaralha sozinho.';
 $('xun').textContent=s.x===1?'ponto':'pontos';$('xval').textContent=s.x;if($('trip').value!==s.trip)$('trip').value=s.trip;
 const e=problem();$('start').textContent=e||'Começar a viagem';$('start').setAttribute('aria-disabled',!!e)}
const perr=t=>{$('perr').textContent=t;$('perr').hidden=!t};
$('addf').onsubmit=e=>{e.preventDefault();const s=S.set,v=$('pname').value.trim().replace(/\s+/g,' ');
 if(!v)return;if(s.people.some(p=>p.toLowerCase()===v.toLowerCase()))return perr('Já tem alguém com esse nome.');
 if(s.people.length>=C.length)return perr('O limite é de '+C.length+' pessoas, uma por cor.');
 perr('');s.people.push(v);fill();$('pname').value='';drawSetup();$('pname').focus()};
$('people').onclick=e=>{const b=e.target.closest('[data-x]');if(b){S.set.people.splice(+b.dataset.x,1);fill();perr('');drawSetup()}};
$('people').onchange=e=>{const s=S.set,p=s.people[e.target.dataset.p],v=e.target.value,o=s.people.find(q=>s.ini[q]===v);if(o)s.ini[o]=s.ini[p];s.ini[p]=v;drawSetup()};
$('pal').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const s=S.set,c=b.dataset.c;s.pick=(s.pick||[]).filter(k=>k!==c);if(s.pal.includes(c))s.pal=s.pal.filter(k=>k!==c);else{s.pal.push(c);s.pick=s.pick.filter(k=>s.pal.includes(k));if(s.pal.length>s.people.length){const k=s.pal.slice(0,-1).findIndex(q=>!s.pick.includes(q));s.pal.splice(k<0?0:k,1)}s.pick.push(c)}drawSetup();$(b.id).focus()};
$('m0').onclick=()=>{S.set.mode=0;drawSetup()};$('m1').onclick=()=>{S.set.mode=1;drawSetup();$('people').scrollIntoView({block:'center'})};
$('f0').onclick=()=>{S.set.fix=0;drawSetup()};$('f1').onclick=()=>{S.set.fix=1;drawSetup()};
const step=d=>{const s=S.set;s.x=Math.min(100,Math.max(1,s.x+d*(s.x>=20&&!(s.x===20&&d<0)?5:1)));drawSetup()};
$('less').onclick=()=>step(-1);$('more').onclick=()=>step(1);
$('trip').oninput=e=>{S.set.trip=e.target.value;save()};
$('about').onclick=()=>dlg(`<div class="dh"><h2 id="dt">Sobre e privacidade</h2></div><div class="db"><p><b>No carro:</b> quem dirige não marca pontos. Deixe o celular com um passageiro.</p><p><b>Privacidade:</b> o jogo não coleta nem envia seus dados, não tem anúncios e não pede cadastro. Nomes, placares e histórico ficam guardados só neste navegador e não passam para outro aparelho.</p><p>Para apagar, use Apagar em cada jogo do histórico ou limpe os dados deste site no navegador.</p><button class="go" data-a="close">Entendi</button></div>`);
$('start').onclick=()=>{const s=S.set;if(problem()){if(s.people.length<2){$('pname').focus()}else $('pal').scrollIntoView({block:'center'});return}
 const c=s.pal.length;let first=null;
 if(s.mode){first=s.people.map(p=>s.pal.indexOf(s.ini[p]));first.push(...shuf([...Array(c).keys()].filter(k=>!first.includes(k))))}
 S.cur={id:newId(),trip:s.trip.trim(),t:Date.now(),people:s.people.slice(),pal:s.pal.slice(),x:s.x,fix:s.fix?1:0,man:s.mode,log:[],rows:cycle(c,null,first)};
 save();show('game');toast(s.mode?'Boa viagem!':'Cores sorteadas. Boa viagem!')};

/* ---- jogo ---- */
function drawGame(hit=-1){const G=g();if(!G)return show('home');const sc=score(G),r=round(G),n=G.log.length,left=G.x-n%G.x;
 $('gtitle').textContent=G.trip||'Cor na Estrada';$('gtotal').textContent=n+(n===1?' ponto':' pontos');
 const led=ranking({people:G.people,sc}).slice(0,3).filter(k=>k[1]>0);$('rank').hidden=!led.length;
 $('rank').innerHTML=led.map(([p,s,pos])=>`<li>${medal(pos)}<span>${esc(p)}</span><b>${s}</b></li>`).join('');
 $('dash').hidden=!!G.fix;$('left').textContent=G.fix?'Cores fixas até o fim da partida':left===1?'No próximo ponto as cores embaralham':'Faltam '+left+' pontos para embaralhar';
 $('dash').innerHTML=Array.from({length:Math.min(G.x,25)},(_,i)=>`<i class="${(i+1)/Math.min(G.x,25)<=(n%G.x)/G.x+1e-9?'on':''}"></i>`).join('');
 $('cards').className='wrap'+(G.people.length<4?' few':'');
 $('cards').innerHTML=G.people.map((p,i)=>{const c=colorOf(G,i,r);return`<button class="card${i===hit?' hit':''}" data-p="${i}" ${sty(c)} aria-label="${by[c].n}, ponto para ${esc(p)}, tem ${sc[i]}"><span class="k">${by[c].n}</span><span class="n">${esc(up(p))}</span><span class="s">${sc[i]}</span><svg viewBox="-8 -4 208 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill="#35383d" d="M-900 112H1100V190H-900z"/><path stroke="#ffd21f" stroke-width="3" stroke-dasharray="24 16" d="M-904 161H1100"/>${car(by[c].h)}</svg></button>`}).join('');
 const own=G.people.map((_,i)=>colorOf(G,i,r)),fr=G.pal.filter(c=>!own.includes(c));
 $('free').textContent=fr.length?'Sem dono nesta rodada: '+fr.map(c=>by[c].n).join(', ')+'. Não valem ponto.':'';
 $('undo').disabled=!n;$('undo').style.opacity=n?1:.5;save()}
$('cards').onclick=e=>{const b=e.target.closest('.card');if(!b)return;const G=g(),p=+b.dataset.p,r=round(G);
 G.log.push([p,G.pal.indexOf(colorOf(G,p,r)),Date.now()]);vib(35);
 const ch=round(G)>r;drawGame(p);const f=$('cards').children[p];if(e.detail===0)f.focus();
 if(ch){swap();toast('As cores trocaram!');vib([80,60,80])}};
$('undo').onclick=()=>{const G=g();if(G.log.length){const r=round(G);G.log.pop();drawGame();if(round(G)<r){swap();toast('Ponto desfeito. As cores voltaram.')}}};
function dlg(h){const d=$('dlg');d.innerHTML=h;if(!d.open)d.showModal()}
let tt;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3000)}
const swap=()=>{for(const c of $('cards').children)c.classList.add('swap')};
$('redo').onclick=()=>dlg(`<div class="dh"><h2 id="dt">Reiniciar sem salvar?</h2></div><div class="db"><p>O placar atual é apagado e não vai para o histórico.</p><button class="go" data-a="restart">Reiniciar do zero</button><button class="line" data-a="leave">Sair e mudar pessoas ou cores</button><button class="line" data-a="close">Continuar jogando</button></div>`);
function restart(){const G=g();S.cur={...G,id:newId(),t:Date.now(),log:[],rows:cycle(G.pal.length,null,G.man?G.rows[0]:null)};drawGame();swap();toast('Jogo reiniciado')}
$('end').onclick=()=>{const n=g().log.length;dlg(`<div class="dh"><h2 id="dt">Finalizar a partida?</h2></div><div class="db"><p>${n?'O placar vai para o histórico e não dá para voltar a marcar pontos.':'Ninguém pontuou ainda, então este jogo não será guardado.'}</p><button class="go" data-a="finish">Finalizar partida</button><button class="line" data-a="close">Continuar jogando</button></div>`)};
/* [nome, pontos, posição]. Empatados dividem a posição: 1º, 1º, 3º. */
const ranking=R=>R.people.map((p,i)=>[up(p),+R.sc[i],1+R.sc.filter(s=>+s>+R.sc[i]).length]).sort((a,b)=>b[1]-a[1]);
const MC=['','#ffd21f','#ccd1d6','#d98a4b'];
const medal=n=>`<svg class="med" viewBox="0 0 44 56" role="img" aria-label="${n}º lugar"><path fill="#d42020" d="M8 0h12l8 22H16z"/><path fill="#1f5fd0" d="M36 0H24l-8 22h12z"/><circle cx="22" cy="36" r="18" fill="${MC[n]}" stroke="#16181a" stroke-width="3"/><circle cx="22" cy="36" r="13" fill="none" stroke="#0004" stroke-width="2"/><text x="22" y="44" text-anchor="middle" font-size="22" font-weight="800" fill="#16181a">${n}</text></svg>`;
const cup='<svg class="cup" viewBox="0 0 100 100" aria-hidden="true"><path fill="none" stroke="#e0a800" stroke-width="7" d="M28 20H10c0 22 8 32 24 34M72 20h18c0 22-8 32-24 34"/><path fill="#ffd21f" d="M25 8h50v24c0 22-10 34-25 34S25 54 25 32z"/><path fill="#fff8" d="M32 14h8v20c0 10 2 16 6 22-10-4-14-14-14-24z"/><path fill="#e0a800" d="M45 64h10v14H45z"/><path fill="#ffd21f" d="M34 76h32v8H34z"/><path fill="#6b4226" d="M28 84h44v12H28z"/><path fill="#fff" d="M50 20l4 8 9 1-6.500 6 1.500 9-8-4.500-8 4.500 1.500-9-6.500-6 9-1z"/></svg>';
const podium=R=>{const k=ranking(R).slice(0,3).filter(a=>a[1]>0);return'<div class="pod">'+[1,0,2].map(i=>{const a=k[i];return a?`<section style="--p:${MC[a[2]]};--h:${[0,104,78,60][a[2]]}px" aria-label="${a[2]}º lugar: ${esc(a[0])}">${medal(a[2])}<b>${esc(a[0])}</b><div>${a[1]}<small>${a[1]===1?'ponto':'pontos'}</small></div></section>`:'<span></span>'}).join('')+'</div>'};
const bars=R=>{const k=ranking(R),m=k[0][1]||1;return k.map(([p,s,pos])=>`<div class="bar${s===k[0][1]?' w':''}" style="--w:${+s/m*100}%"><span>${pos<4&&s>0?medal(pos):pos+"º"} ${esc(p)}</span><b>${+s}</b><i></i></div>`).join('')};
const names=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' e '+a[a.length-1];
const winner=R=>{const k=ranking(R),w=k.filter(a=>a[1]===k[0][1]).map(a=>a[0]);return w.length>1?'Empate: '+names(w):w[0]+' venceu'};
function finish(){const G=g();if(!G.log.length){S.cur=null;save();$('dlg').close();return show('home')}
 const cc=G.pal.map((_,k)=>G.log.filter(l=>l[1]===k).length),top=Math.max(...cc);
 const R={id:G.id,trip:G.trip,t:G.t,end:Date.now(),people:G.people,sc:score(G),x:G.x,n:G.log.length,top:[G.pal[cc.indexOf(top)],top]};
 S.games.unshift(R);S.cur=null;save();push(R);
 show('home');dlg(`<div class="dh">${cup}<h2 id="dt">${esc(winner(R))}</h2><p>${R.n===1?'1 ponto marcado':R.n+' pontos marcados'}</p></div><div class="db">${podium(R)}<div class="rec" style="margin-top:-10px">${bars(R)}</div><button class="go" data-a="again">Jogar de novo com a turma</button><button class="line" data-a="close">Voltar ao início</button></div>`)}
$('dlg').onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==='finish')return finish();$('dlg').close();if(a==='restart')restart();if(a==='leave'){S.cur=null;save();show('setup')}if(a==='again')show('setup');if(a==='cont')show('game');if(a==='del'){const id=e.target.dataset.id;S.games=S.games.filter(x=>x.id!==id);save();drawHist();if(db)db.doc('games/'+id).delete().catch(()=>{})}};

/* ---- histórico ---- */
function drawHist(){const L=S.games;$('hcount').textContent=L.length?L.length+(L.length>1?' jogos':' jogo'):'';
 $('hlist').innerHTML=L.length?L.map(R=>{const d=new Date(+R.t),top=by[R.top&&R.top[0]],min=Math.max(1,Math.round((R.end-R.t)/6e4));return`<article class="rec"><header><div><h2>${esc(winner(R))}</h2><p>${R.trip?esc(R.trip)+', ':''}${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</p></div><button data-d="${esc(R.id)}">Apagar</button></header>${bars(R)}<p style="margin-top:12px">${min<60?min+' min':(min/60|0)+' h '+min%60+' min'} de jogo.${top?` Cor que mais pontuou: ${top.n}, ${+R.top[1]}.`:''}</p></article>`}).join(''):`<div class="none"><svg viewBox="-4 -4 200 164" aria-hidden="true">${car('#1f5fd0')}</svg><h2>Nenhum jogo guardado</h2><p>Quando você finalizar uma partida, o placar aparece aqui.</p><button class="go" data-go="setup" style="margin-top:16px;padding-inline:24px">Nova partida</button></div>`}
$('hlist').onclick=e=>{const b=e.target.closest('[data-d]');if(b)dlg(`<div class="dh"><h2 id="dt">Apagar este jogo?</h2></div><div class="db"><p>O placar some do histórico de vez.</p><button class="go" data-a="del" data-id="${esc(b.dataset.d)}">Apagar</button><button class="line" data-a="close">Manter</button></div>`)};

/* Cópia do histórico na conta (só na versão web; no APK fica tudo no aparelho) */
let db=null;const push=R=>{if(!db||R.sy)return;const{sy,...d}=R;db.doc('games/'+R.id).set(d).then(()=>{R.sy=1;save()}).catch(()=>{})};
const okRec=d=>d&&Array.isArray(d.people)&&Array.isArray(d.sc)&&d.people.length&&d.people.length===d.sc.length;
(async()=>{try{if(!window.claude||!claude.use)return;db=await claude.use('db');if(!db)return;
 const q=await db.collection('games').get(),fresh=!(q.metadata&&q.metadata.fromCache),on=new Map(q.docs.map(d=>[d.id,d.data()]));
 if(fresh)S.games=S.games.filter(R=>!R.sy||on.has(R.id));
 on.forEach((d,id)=>{if(okRec(d)&&!S.games.some(R=>R.id===id))S.games.push({...d,id,sy:1})});
 S.games.sort((a,b)=>b.t-a.t);save();S.games.forEach(push);if(view==='hist'||view==='home'||view==='geral')show(view)}catch(e){}})();

window.appBack=()=>{if($('dlg').open){$('dlg').close();return true}if(view!=='home'){show('home');return true}return false};
$('heroA').innerHTML=side('#d42020','transform="translate(0 246)"')+side('#ffd21f','transform="translate(-330 246)"');
$('heroB').innerHTML=side('#1f5fd0','transform="translate(0 222) scale(.75)"')+side('#ffffff','transform="translate(-210 222) scale(.75)"');
if(S.set.pal.length>S.set.people.length)fill();
show(S.cur?'game':'home');
}
