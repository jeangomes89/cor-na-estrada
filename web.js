/* Só da versão web: instalar, funcionar sem internet, tela ligada e botão voltar do navegador. */
(()=>{
const $=i=>document.getElementById(i),ic=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
// Sem internet: guarda o site, mostra a situação em "Mais" e avisa quando chega versão nova.
const local=location.protocol==='file:',off=document.createElement('p');off.id='off';off.className='sub';
off.textContent=local?'Aberto direto da pasta: use o abrir.bat para instalar e jogar sem internet.':'Preparando o uso sem internet…';
document.querySelector('#mais .stack').append(off);
if('serviceWorker'in navigator&&!local){const antes=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').then(r=>addEventListener('focus',()=>r.update().catch(()=>{}))).catch(()=>{off.textContent='O uso sem internet não está disponível neste navegador.'});
 navigator.serviceWorker.ready.then(()=>{off.className='sub ok';off.textContent='Pronto para jogar sem internet.'});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!antes||$('nova'))return;const n=document.createElement('div');n.id='nova';n.setAttribute('role','status');
  n.innerHTML='<span>Chegou uma versão nova</span><button class="go">Atualizar</button>';n.lastChild.onclick=()=>location.reload();document.body.append(n)})}
// Pede ao navegador para não apagar o histórico quando faltar espaço.
if(navigator.storage&&navigator.storage.persist)document.addEventListener('click',()=>navigator.storage.persist().catch(()=>{}),{once:true});
if(!navigator.vibrate)$('vib').hidden=true;

// Tela ligada durante a partida (no app quem faz isso é o Android).
let lock=null,pedindo=false;
async function tela(){const quer=!$('game').hidden&&document.visibilityState==='visible';
 if(!navigator.wakeLock||pedindo)return;
 if(quer&&!lock){pedindo=true;try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}catch(e){}pedindo=false}
 else if(!quer&&lock)lock.release().catch(()=>{})}
new MutationObserver(tela).observe($('game'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',tela);document.addEventListener('click',tela);tela();

// Voltar do navegador: fecha o diálogo ou volta ao início antes de sair do site.
let armado=false;
const armar=()=>{if(!armado&&($('dlg').open||$('home').hidden)){history.pushState({jogo:1},'');armado=true}};
document.addEventListener('click',()=>setTimeout(armar));
addEventListener('popstate',()=>{armado=false;if(window.appBack())armar()});

// Instalar: cartão no início e item em "Mais". Sem o convite automático do navegador, mostra o caminho.
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/Android/.test(navigator.userAgent);
const dentro=()=>matchMedia('(display-mode: standalone)').matches||!!navigator.standalone,K='corestrada.web';
let feito=dentro(),fechou=false,convite=null;try{fechou=localStorage.getItem(K)==='1'}catch(e){}
const b=document.createElement('button');b.id='instalar';
b.innerHTML=ic('M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14')+'<span>Instalar o app</span>'+ic('M9 5l7 7-7 7');
document.querySelector('.menu').prepend(b);
const faixa=document.createElement('div');faixa.className='wrap';faixa.id='faixa';
faixa.innerHTML='<section class="box" id="inst"><img src="icone-192.png" alt=""><div><h2>Instale o app</h2><p class="sub">Abre em tela cheia e funciona sem internet.</p></div><button class="x" aria-label="Fechar aviso">×</button><button class="go">Instalar</button></section>';
$('hbody').before(faixa);
const ver=()=>{b.hidden=feito;faixa.hidden=feito||fechou};ver();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});
addEventListener('appinstalled',()=>{feito=true;convite=null;ver()});
faixa.querySelector('.x').onclick=()=>{fechou=true;try{localStorage.setItem(K,'1')}catch(e){}ver()};
const passos=ios?['Abra este site no Safari e toque em Compartilhar.','Escolha Adicionar à Tela de Início.','Toque em Adicionar.']
 :android?['Abra este site no Chrome e toque no menu de três pontos.','Escolha Instalar app ou Adicionar à tela inicial.','Confirme em Instalar.']
 :['Abra este site no Chrome ou no Edge.','Clique no ícone de instalar, no fim da barra de endereço.','Confirme em Instalar.'];
b.onclick=faixa.querySelector('.go').onclick=async()=>{
 if(convite){const c=convite;convite=null;c.prompt();return}
 $('dlg').innerHTML='<div class="dh"><h2 id="dt">Como instalar</h2></div><div class="db">'+(local?'<p>O site está aberto direto da pasta, e assim o navegador não deixa instalar. Feche e abra pelo arquivo abrir.bat.</p>':'<ol class="how">'+passos.map(p=>'<li><span>'+p+'</span></li>').join('')+'</ol>')+'<button class="go" data-a="close">Entendi</button></div>';$('dlg').showModal()};

// Atalhos do ícone instalado (segurar o ícone): abrem direto na tela.
const ir=new URLSearchParams(location.search).get('ir');
if(ir){history.replaceState(null,'',location.pathname);const a=ir==='nova'?$('hbody').querySelector('[data-go=setup]'):document.querySelector('#tabs [data-go="'+(ir==='ranking'?'geral':'home')+'"]');if(a)a.click()}
})();
