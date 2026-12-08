/* Demonstrações animadas: Zig Electron (quadro elétrico) e Zig Clean (iPhone) */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Zig Electron ---------- */
const E=document.getElementById('elx');
if(E){
const cv=E.querySelector('.elx-cv'),st=E.querySelector('.elx-stage'),side=E.querySelector('.elx-side'),
 stp=[...E.querySelectorAll('.elx-steps li')],M='midia/';
const fit=()=>cv.style.transform='scale('+(st.clientWidth/960)+')';fit();new ResizeObserver(fit).observe(st);
const Q={foto:{qf1:[.4884,.2949],dps:[.3879,.5375],b4:[.5068,.6489]},
 campo:{qf1:[.4993,.2389],alim:[.4792,.1187],dps:[.3726,.5833],bombas:[.4824,.5572],b4:[.5196,.7254]}};
const pt=(q,x,y,w,h)=>[x+q[0]*w,y+q[1]*h];
const SL={cr:'cr',wa:'wa',ok:'ok',in:'in'};
const sl=(c,t)=>`<span class="sl ${SL[c]}">${t}</span>`;
const ab=(x,y,w,h,t,body,cls='')=>`<div class="f ab ${cls}" data-t="${t}" style="left:${x}px;top:${y}px;${w?'width:'+w+'px;':''}${h?'height:'+h+'px;':''}">${body}</div>`;
const PH=(x,y,hora,body,fluke,rot)=>`<div class="f ab ph" data-t="0" style="left:${x}px;top:${y}px"><div class="sc"><div class="sb"><span>${rot||'Zig Electron'}</span><span>${hora}</span></div><div class="ap">${body}</div></div></div>`+
 (fluke?`<div class="f ab fk" data-t="0" style="left:${x+23}px;top:${y+478}px"><i class="ln"></i><span class="lb"><span class="lg">FLUKE</span><span class="md">iSee<small>THERMAL CAMERA</small></span></span></div>`:'');
const msg=(t,txt,me)=>`<div class="f msg${me?' me':''}" data-t="${t}">${me?'':'<b>Agente:</b> '}${txt}</div>`;
/* etiqueta com linha até o ponto */
const TG=(p,x,y,t,b,s,c)=>`<div class="f ab tg" data-t="${t}" data-p="${p[0]},${p[1]}" style="left:${x}px;top:${y}px"><b>${b}</b>${s} ${c||''}</div>`;
function UNI(r01,t0=900){
 const br=[['B1','3F'],['B2','3F'],['B3','3F'],['B4','3F'],['C1','C'],['C2',r01?'A':'C'],['C3',r01?'B':'C'],['C4','A'],['C5',r01?'B':'C'],['C6','C']];
 if(r01)br.splice(4,0,['B5','3F']);
 const n=br.length,w=400;let k=0;const d=()=>` class="f dr" pathLength="1" data-t="${t0+(k++)*60}"`;
 let s=`<svg viewBox="0 0 ${w} 240" font-family="Segoe UI,system-ui,sans-serif" font-size="11"><path${d()} d="M${w/2} 8V34M${w/2} 60V84M30 84H${w-30}" stroke="#1f2a37" stroke-width="2" fill="none"/>`;
 s+=`<rect x="${w/2-9}" y="34" width="18" height="26" fill="#fff" stroke="#1f2a37" stroke-width="1.5"/><text x="${w/2+14}" y="51" fill="#1f2a37" font-weight="600">QF1 ${r01?400:350} A</text><text x="${w/2+8}" y="20" fill="#5d6876">Alimentador 240 mm²</text>`;
 s+=`<path${d()} d="M44 84V100" stroke="#1f2a37" stroke-width="1.5"/><rect x="36" y="100" width="16" height="20" fill="${r01?'#e8f1fc':'#fff'}" stroke="${r01?'#2f7de1':'#1f2a37'}" stroke-width="1.5"/><text x="44" y="134" text-anchor="middle" fill="${r01?'#1f4f86':'#5d6876'}">DPS</text>`;
 br.forEach((b,i)=>{const x=78+i*((w-108)/(n-1)),nw=r01&&(b[0]=='B5'||['C2','C3','C5'].includes(b[0]));
  s+=`<path${d()} d="M${x} 84V150M${x} 170V196" stroke="#1f2a37" stroke-width="1.5" fill="none"/><rect x="${x-6}" y="150" width="12" height="20" fill="${nw?'#e8f1fc':'#fff'}" stroke="${nw?'#2f7de1':'#1f2a37'}" stroke-width="1.3"/><text x="${x}" y="212" text-anchor="middle" fill="#1f2a37" font-weight="600">${b[0]}</text><text x="${x}" y="228" text-anchor="middle" fill="${nw?'#1f4f86':'#5d6876'}">${b[1]}</text>`});
 return s+'</svg>'}
function BARS(w,h,t0,mini){
 const ph=[['A',212,251],['B',198,246],['C',355,268]],base=h-(mini?22:44),top=mini?14:30,sc=v=>(base-top)*v/400,bw=mini?22:52,gap=mini?(w-60)/3:(w-100)/3;
 let s=`<svg viewBox="0 0 ${w} ${h}" font-family="Segoe UI,system-ui,sans-serif" font-size="${mini?10:12.5}">`;
 if(!mini)for(let v=0;v<=400;v+=100){const y=base-sc(v);s+=`<path d="M48 ${y}H${w-12}" stroke="#e6e9ed"/><text x="40" y="${y+4}" text-anchor="end" fill="#8a95a3">${v}</text>`}
 ph.forEach((p,i)=>{const x=(mini?30:80)+i*gap;
  s+=`<rect class="f bar" data-t="${t0+i*200}" x="${x}" y="${base-sc(p[1])}" width="${bw}" height="${sc(p[1])}" fill="${p[0]=='C'?'#c0392b':'#102b30'}"/>`;
  s+=`<text class="f" data-t="${t0+600+i*200}" x="${x+bw/2}" y="${base-sc(p[1])-6}" text-anchor="middle" fill="#1f2a37" font-weight="600">${p[1]}</text>`;
  if(!mini){s+=`<rect class="f bar" data-t="${t0+3000+i*200}" x="${x+bw+6}" y="${base-sc(p[2])}" width="${bw}" height="${sc(p[2])}" fill="#9dbbe0"/><text class="f" data-t="${t0+3600+i*200}" x="${x+bw*1.5+6}" y="${base-sc(p[2])-6}" text-anchor="middle" fill="#1f4f86">${p[2]}</text>`}
  s+=`<text x="${x+(mini?bw/2:bw+3)}" y="${base+(mini?14:22)}" text-anchor="middle" fill="#1f2a37" font-weight="600">${mini?p[0]:'Fase '+p[0]}</text>`});
 const ya=base-sc(255);
 s+=`<path class="f" data-t="${t0+1200}" d="M${mini?20:48} ${ya}H${w-12}" stroke="#d99413" stroke-dasharray="5 4" stroke-width="1.5"/>`;
 if(!mini)s+=`<text class="f" data-t="${t0+1200}" x="${w-14}" y="${ya-7}" text-anchor="end" fill="#8a6212">média 255 A</text>`;
 return s+'</svg>'}

const SC=[
{t:'O quadro está aderente ao projeto?',d:'A inspeção comprova se o quadro ainda é o do projeto. O agente põe lado a lado o projeto R00 e a foto e confere item por item. Carga a mais, carga removida ou proteção faltando: o quadro perdeu a aderência.',
 f:[[400,'09:42','Foto do QD-03 recebida'],[900,'09:42','Projeto R00, de 2019, aberto'],[1600,'09:42','Alimentador: projeto 240 mm², campo 185 mm²'],[3000,'09:43','QF1: projeto 350 A, campo 400 A'],[4400,'09:43','DPS do projeto não está no quadro'],[5800,'09:43','Carga a mais: B5, Bomba 5, fora do projeto'],[7000,'09:44','Carga removida: C4 não existe mais'],[8000,'09:44','Quadro não aderente: agentes acionados']],
 h:()=>{const k=448/400,L=(x,y)=>[21+x*k,54+y*k],R=q=>[491+q[0]*448,54+q[1]*336-20];
  const pr=[[L(200,20),R([.4884,.18]),1600,'#c0392b'],[L(200,47),R(Q.foto.qf1),3000,'#d99413'],[L(44,110),R(Q.foto.dps),4400,'#c0392b'],[L(386,160),R(Q.foto.b4),5800,'#d99413']];
  let ov='';pr.forEach(p=>{const[a,b,t,c]=p;ov+=`<circle class="f ring" data-t="${t}" cx="${a[0]}" cy="${a[1]}" r="13" fill="none" stroke="${c}" stroke-width="2.5"/><circle class="f ring" data-t="${t+500}" cx="${b[0]}" cy="${b[1]}" r="13" fill="none" stroke="${c}" stroke-width="2.5"/><path class="f dr" pathLength="1" data-t="${t+150}" d="M${a[0]} ${a[1]}C${a[0]+130} ${a[1]-60} ${b[0]-130} ${b[1]-60} ${b[0]} ${b[1]}" stroke="${c}" stroke-width="2" fill="none"/>`});
  return ab(20,20,450,330,0,`<div class="hd"><b>Projeto R00</b> · unifilar de 2019</div>${UNI(0,200)}<svg viewBox="0 0 400 240" style="position:absolute;left:0;top:34px" font-family="Segoe UI" font-size="10"><g class="f" data-t="5600"><path d="M370 84H398V150" stroke="#d99413" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/><text x="398" y="76" text-anchor="end" fill="#8a6212">B5 sem projeto</text></g><g class="f" data-t="7000"><path d="M297 152l16 16M313 152l-16 16" stroke="#d99413" stroke-width="2"/><text x="305" y="244" text-anchor="middle" fill="#8a6212">removido</text></g></svg>`,'pn')+
  ab(490,20,450,330,300,`<div class="hd"><b>Campo</b> · foto de 09:42</div><div class="cimg"><img src="${M}electron-foto.jpg" alt=""><i class="f scan" data-t="700"></i></div>`,'pn')+
  `<svg class="ov2" viewBox="0 0 960 600">${ov}</svg>`+
  ab(20,368,920,0,1400,`<table><tr><th>Item</th><th>Projeto R00</th><th>Campo</th><th>Resultado</th></tr>
  <tr class="f" data-t="1900"><td>Alimentador</td><td>cabo 240 mm²</td><td>cabo 185 mm²</td><td>${sl('cr','Crítico')}</td></tr>
  <tr class="f" data-t="3300"><td>Disjuntor geral QF1</td><td>3P 350 A</td><td>3P 400 A</td><td>${sl('wa','Divergente')}</td></tr>
  <tr class="f" data-t="4700"><td>Proteção contra surtos</td><td>DPS classe II</td><td>não instalado</td><td>${sl('cr','Ausente')}</td></tr>
  <tr class="f" data-t="6100"><td>Circuitos trifásicos</td><td>B1 a B4</td><td>B1 a B4 e B5, Bomba 5</td><td>${sl('wa','Carga nova')}</td></tr>
  <tr class="f" data-t="7000"><td>Circuitos monofásicos</td><td>C1 a C6</td><td>C4 removido</td><td>${sl('wa','Carga removida')}</td></tr></table>`,'pn')}},
{t:'Termografia: onde está esquentando?',d:'O eletricista faz o termograma com a Fluke iSee. O agente mede os pontos de cada fase, calcula a diferença de temperatura e classifica a gravidade.',
 f:[[400,'09:47','Termograma recebido da Fluke iSee'],[2600,'09:47','Fase A 48,1 °C · fase B 46,9 °C · fase C 82,7 °C'],[4200,'09:47','ΔT de 34,6 °C entre as fases C e A'],[5400,'09:48','Gravidade crítica: intervenção imediata'],[6800,'09:48','Pedido ao eletricista: medir as correntes']],
 h:()=>{const X=301,Y=54,W=418,H=313,S=(x,y)=>[X+x*W,Y+y*H];const sp=[[S(.21,.26),'Sp1','48,1 °C',1000],[S(.45,.26),'Sp2','46,9 °C',1700],[S(.69,.48),'Sp3','82,7 °C',2400]];
  return PH(36,14,'09:47',`<h4>Fluke iSee · QD-03</h4><img class="f" data-t="150" src="${M}electron-termica.jpg" alt="" style="height:120px;object-fit:cover;border:0">`+msg(300,'Termograma do QD-03, porta aberta.',1)+msg(1000,'recebido. Medindo os pontos de cada fase.')+msg(6200,'fase C crítica. Meça as correntes das três fases.'),1)+
  ab(300,20,420,348,200,`<div class="hd"><b>Termograma</b> · QD-03 · 09:47 · ε 0,95</div><div class="tim"><img class="f rv" data-t="300" src="${M}electron-termica.jpg" alt=""></div><div class="tsc"><span>85</span><i></i><span>30 °C</span></div>`,'pn')+
  sp.map(s=>`<div class="f ab spt" data-t="${s[3]}" style="left:${s[0][0]-11}px;top:${s[0][1]-11}px"><i></i><span>${s[1]} · ${s[2]}</span></div>`).join('')+
  ab(740,20,196,0,900,`<table><tr><th>Ponto</th><th>°C</th></tr><tr class="f" data-t="1100"><td>Sp1 · fase A</td><td>48,1</td></tr><tr class="f" data-t="1800"><td>Sp2 · fase B</td><td>46,9</td></tr><tr class="f hl" data-t="2500"><td>Sp3 · fase C</td><td><b style="color:#a32d22">82,7</b></td></tr><tr class="f" data-t="3000"><td>Ambiente</td><td>31,0</td></tr></table>`,'pn')+
  ab(740,212,196,0,3800,`<small>ΔT entre fases C e A</small><b>34,6 °C</b>`,'pn dtb')+
  ab(300,388,636,0,4400,`<div class="hd"><b>Gravidade pela diferença de temperatura entre fases</b></div><table><tr><th>ΔT</th><th>Classificação</th><th>Ação</th></tr><tr class="f" data-t="4600"><td>até 3 °C</td><td>${sl('ok','Normal')}</td><td>acompanhar na próxima inspeção</td></tr><tr class="f" data-t="4800"><td>4 a 15 °C</td><td>${sl('wa','Atenção')}</td><td>programar manutenção</td></tr><tr class="f hl" data-t="5000"><td><b>acima de 15 °C</b></td><td>${sl('cr','Crítica')}</td><td><b>intervenção imediata</b>: sobrecarga ou mau contato</td></tr></table>`,'pn')}},
{t:'As cargas estão balanceadas?',d:'Com as correntes do alicate, o agente confirma a fase sobrecarregada e simula para onde mover os circuitos até equilibrar.',
 f:[[1200,'09:48','Correntes: A 212 · B 198 · C 355 A'],[3400,'09:48','Fase C 39% acima da média'],[5200,'09:49','Mover C2, C3 e C5 reduz para 5%'],[7000,'09:50','B5 mede 41 A: carga fora do projeto']],
 h:()=>PH(36,40,'09:48',`<h4>Correntes · alicate</h4><table class="cur"><tr class="f" data-t="500"><td>Fase A</td><td>212 A</td></tr><tr class="f" data-t="700"><td>Fase B</td><td>198 A</td></tr><tr class="f" data-t="900"><td>Fase C</td><td><b style="color:#a32d22">355 A</b></td></tr><tr class="f" data-t="1100"><td>Neutro</td><td>149 A</td></tr></table>`+
  msg(3600,'fase C 39% acima da média. Meça o circuito B5.')+msg(6600,'B5: 41 A por fase.',1))+
  ab(300,14,636,404,800,`<div class="hd"><b>Corrente por fase</b> · medido <i class="k1"></i> e após redistribuir <i class="k2"></i></div>${BARS(636,366,1400)}`,'pn')+
  ab(600,90,0,0,3300,`<b>Desequilíbrio 39%</b>referência de projeto: até 10%`,'tg')+
  ab(770,90,0,0,5800,`<b>Simulado: 5%</b>após mover C2, C3 e C5`,'tg')+
  ab(300,436,636,0,4600,`<table><tr><th>Circuito</th><th>Fase hoje</th><th>Proposta do agente</th></tr><tr class="f" data-t="4800"><td>C2 Tomadas</td><td>C</td><td>A</td></tr><tr class="f" data-t="5000"><td>C3 Tomadas</td><td>C</td><td>B</td></tr><tr class="f" data-t="5200"><td>C5 Aquecedor</td><td>C</td><td>B</td></tr></table>`,'pn')},
{t:'Relatório técnico pelas normas ABNT',d:'Antes de mexer no projeto, o agente de normas redige o relatório com as constatações, a gravidade e as recomendações.',
 f:[[1200,'10:04','Constatações classificadas por gravidade'],[3600,'10:05','Recomendações com prazo sugerido'],[4300,'10:05','Referências ABNT aplicadas'],[5400,'10:06','Enviado para assinatura do engenheiro']],
 h:()=>ab(36,30,226,0,300,`<table><tr><th>Conteúdo</th><th>Folha</th></tr>${['Constatações','Fotos e vídeo','Termografia','Correntes','Campo × R00','Recomendações'].map((c,i)=>`<tr class="f" data-t="${500+i*250}"><td>${c}</td><td>${i+1}</td></tr>`).join('')}</table>`,'pn')+
  ab(36,330,226,0,5600,`O relatório segue para o engenheiro responsável revisar e assinar. O Zig Electron não emite ART.`,'pn nt')+
  `<i class="f ab sh" data-t="0" style="left:300px;top:32px"></i><i class="f ab sh" data-t="0" style="left:294px;top:26px"></i>`+
  ab(288,20,452,560,0,`<div class="dh f" data-t="200"><div><small>Relatório técnico de inspeção</small><b>QD-03 · Casa de bombas</b></div><div class="r">Contrato 0412<br>Revisão A · folha 1 de 6</div></div>
  <div class="f" data-t="700"><b>1. Objetivo e método</b><p>Inspeção por vídeo e fotos, termografia infravermelha e medição de correntes, com comparação ao projeto R00.</p></div>
  <b class="f" data-t="1100">2. Constatações</b><table class="f" data-t="1100"><tr><th>Nº</th><th>Constatação</th><th>Gravidade</th></tr>
  ${[['Alimentador de 185 mm² com disjuntor geral de 400 A','cr','Crítica'],['DPS previsto em projeto não instalado','cr','Alta'],['Fase C a 82,7 °C e desequilíbrio de 39%','wa','Média'],['Circuito B5, Bomba 5, sem registro no projeto','wa','Média'],['Unifilar ausente no quadro','in','Baixa']].map((r,i)=>`<tr class="f" data-t="${1300+i*400}"><td>${i+1}</td><td>${r[0]}</td><td>${sl(r[1],r[2])}</td></tr>`).join('')}</table>
  <div class="f" data-t="3500"><b>3. Recomendações</b><p>Adequar alimentador ou proteção geral; instalar DPS classe II; redistribuir C2, C3 e C5; atualizar o projeto para R01.</p></div>
  <div class="f" data-t="4200"><b>4. Referências normativas</b><p>ABNT NBR 5410 · ABNT NBR IEC 61439 · ABNT NBR 15572</p></div>
  <div class="sg f" data-t="5000"><span>Engenheiro responsável · CREA</span><span>Data e assinatura</span></div>`,'pn doc')+
  ab(764,30,172,0,4300,`<b>Normas aplicadas</b>${[['NBR 5410','Instalações de baixa tensão'],['NBR IEC 61439','Conjuntos de manobra'],['NBR 15572','Termografia']].map((n,i)=>`<p class="f" data-t="${4400+i*300}"><b>${n[0]}</b>${n[1]}</p>`).join('')}`,'pn nr')},
{t:'Uma não conformidade para cada problema',d:'Cada constatação vira uma RNC com evidência, requisito, ação corretiva, responsável e prazo. A crítica chega na hora ao gestor.',
 f:[[700,'10:07','RNC-001 crítica enviada ao gestor'],[1400,'10:07','5 relatórios de não conformidade abertos'],[4100,'10:08','Evidências anexadas: termografia e correntes'],[5400,'10:08','Ação, responsável e prazo definidos'],[6600,'10:09','Fechamento exige nova evidência de campo']],
 h:()=>PH(36,40,'10:08',`<h4>Contrato 0412</h4><div class="f nt2" data-t="500"><small>Zig Electron · agora</small><b>RNC-001 · crítica · QD-03</b>Alimentador de 185 mm² com disjuntor geral de 400 A. Ação imediata recomendada.</div>`+msg(2200,'5 não conformidades abertas no QD-03. Relatórios anexados.')+`<div class="f bt" data-t="2800">Ver RNC-001</div>`,0,'Gestor do contrato')+
  ab(300,20,636,0,900,`<table><tr><th>RNC</th><th>Problema</th><th>Gravidade</th><th>Situação</th></tr>${[['001','Alimentador menor que a proteção','cr','Crítica'],['002','DPS não instalado','cr','Alta'],['003','Fase C quente e desequilíbrio','wa','Média'],['004','Carga B5 sem projeto','wa','Média'],['005','Unifilar desatualizado na porta','in','Baixa']].map((r,i)=>`<tr class="f${i==2?' hl':''}" data-t="${1100+i*300}"><td>${r[0]}</td><td>${r[1]}</td><td>${sl(r[2],r[3])}</td><td>Aberta</td></tr>`).join('')}</table>`,'pn')+
  ab(300,250,636,330,3600,`<div class="hd"><b>RNC-003 · QD-03</b><span>${sl('wa','Média')} ${sl('in','Aberta')}</span></div>
  <div class="ev"><div class="f" data-t="3900"><div class="th2"><img src="${M}electron-termica.jpg" alt=""><span>82,7 °C</span></div><small>Evidência 1 · termografia Fluke iSee</small></div><div class="f" data-t="4200">${BARS(220,120,4300,1)}<small>Evidência 2 · correntes por fase</small></div>
  <dl><dt class="f" data-t="4700">Requisito</dt><dd class="f" data-t="4700">Divisão equilibrada das cargas e proteção contra sobrecarga (NBR 5410).</dd><dt class="f" data-t="5200">Ação corretiva</dt><dd class="f" data-t="5200">Redistribuir C2, C3 e C5 e reapertar as conexões da fase C.</dd><dt class="f" data-t="5700">Responsável · prazo</dt><dd class="f" data-t="5700">Manutenção elétrica · 15 dias</dd><dt class="f" data-t="6400">Fechamento</dt><dd class="f" data-t="6400">Nova termografia e nova medição.</dd></dl></div>`,'pn rnc')},
{t:'Revisão do projeto ou projeto guiado',d:'O projeto existe mas não confere com o quadro: o agente de quadros pede a revisão ao engenheiro. Se o projeto foi perdido, ele cria um novo. Nos dois casos, guia o eletricista no levantamento de cada item do quadro: foto, disjuntor, bitola do cabo e carga.',
 f:[[600,'10:02','Projeto R00 existe, mas não confere'],[1500,'10:03','Levantamento guiado enviado ao eletricista'],[4800,'10:04','11 circuitos, 14 fotos e bitolas recebidos'],[6000,'10:05','Solicitação de revisão SRP-014 enviada'],[8200,'10:08','Revisão aprovada pelo engenheiro']],
 h:()=>{const ck=[['QF1','3P 400 A','foto'],['Alimentador','185 mm²','foto'],['B1 a B4','3P 63 A · 16 mm²','4 fotos'],['B5','3P 50 A · 10 mm²','foto'],['C1 a C6','1P · 2,5 a 10 mm²','5 fotos'],['C4','posição vazia','foto'],['Barras N e PE','conferidas','foto']];
  return `<p class="ab f q5" data-t="0" style="left:20px;top:14px">O projeto do quadro existe e confere com o campo?</p>`+
  ab(20,40,296,74,200,`<b>Existe e confere</b>A inspeção é arquivada como prova de aderência.`,'pn fb')+
  ab(332,40,296,74,400,`<b>Existe, mas não confere ${sl('in','Este caso')}</b>O agente pede a revisão do projeto ao engenheiro.`,'pn fb on')+
  ab(644,40,296,74,600,`<b>Não existe ou foi perdido</b>O agente cria o projeto do zero com o levantamento.`,'pn fb')+
  PH(704,128,'10:03',`<h4>Levantamento guiado · QD-03</h4>`+msg(1500,'fotografe a etiqueta e o cabo de cada disjuntor.')+`<table class="ck">${ck.map((r,i)=>`<tr class="f" data-t="${2000+i*380}"><td><b>${r[0]}</b><br>${r[1]}</td><td>${r[2]} ✓</td></tr>`).join('')}</table>`+msg(4800,'levantamento completo.'),0,'Eletricista')+
  ab(20,134,660,0,5200,`<div class="hd"><b>Solicitação de revisão de projeto · SRP-014</b><span>QD-03 · casa de bombas</span></div>
  <div class="sq"><p><span>Para</span>Engenheiro responsável</p><p><span>Motivo</span>Quadro não aderente ao projeto R00, de 2019</p><p><span>Base</span>Levantamento guiado: 11 circuitos, 14 fotos, bitolas e correntes</p></div>
  <table><tr><th>Alteração encontrada</th><th>Evidência</th></tr>
  <tr class="f" data-t="5500"><td>Bomba 5 ligada sem projeto: B5, 3P 50 A, cabo 10 mm²</td><td>foto · 41 A medidos</td></tr>
  <tr class="f" data-t="5700"><td>Circuito C4 removido, posição vazia</td><td>foto</td></tr>
  <tr class="f" data-t="5900"><td>DPS classe II não instalado</td><td>foto · RNC-002</td></tr>
  <tr class="f" data-t="6100"><td>Alimentador de 185 mm², o projeto pede 240 mm²</td><td>foto · RNC-001</td></tr>
  <tr class="f" data-t="6300"><td>Fase C sobrecarregada: 82,7 °C e 355 A</td><td>termograma · RNC-003</td></tr></table>
  <div class="st"><span class="f" data-t="6700">Enviada 10:05</span><span class="f" data-t="7900">${sl('ok','Aprovada pelo engenheiro 10:08')}</span><span class="f" data-t="8600">Agente de quadros inicia a revisão R01</span></div>`,'pn')}},
{t:'O agente de quadros desenha o projeto',d:'Com o levantamento do eletricista, o agente especialista em quadros desenha o projeto do QD-03 no CAD: unifilar com as revisões marcadas, vista frontal com cotas, quadro de cargas e carimbo. O agente de normas confere e o engenheiro assina.',
 f:[],
 go:(later)=>{const c=cv.querySelector('.xh');if(!c)return;const dy=c.querySelector('em'),cl=cv.querySelector('.cmd'),tl=[...cv.querySelectorAll('.rb [data-k]')],ly=cv.querySelector('.lyr'),po=cv.querySelector('.prp .o'),pl=cv.querySelector('.prp .l'),ms=cv.querySelector('.ms'),zg=ms.querySelector('.zg'),tb=[...cv.querySelectorAll('.tbs span')];
  const LC={Unifilar:'#e8e8e8',Equipamentos:'#f2d14b','Vista frontal':'#4fc8e8',Cotas:'#6fd36f',Textos:'#e8e8e8',Carimbo:'#e8e8e8','Revisões':'#ff6b6b'};
  const hist=['Comando: ABRIR  QD-03_R00.dwg','Comando: SALVARCOMO  QD-03_R01.dwg'];const put=t=>{hist.push(t);cl.innerHTML=hist.slice(-3).map((h,i,a)=>`<p${i==a.length-1?' class="cur"':''}>${h}</p>`).join('')};put('Comando:');
  const zoom=w=>{if(!w){zg.style.transform='';return}const s=Math.min(920/w[2],550/w[3]);zg.style.transform=`translate(${(920-w[2]*s)/2-w[0]*s}px,${(550-w[3]*s)/2-w[1]*s}px) scale(${s})`};
  JSON.parse(c.dataset.mv).forEach(m=>later(m[0],()=>{
   if(m[3]=='PRANCHA'){ms.classList.add('pp');tb.forEach((s,k)=>s.classList.toggle('on',k==1));put('Comando: PRANCHA  01 · formato A3');return}
   if(m[3]=='ZOOM'){c.style.opacity=0;tl.forEach(b=>b.classList.remove('on'));zoom(m[1]);put(m[1]?'Comando: ZOOM  Janela · '+m[2]:'Comando: ZOOM  Extensão');return}
   c.style.left=(40+m[1]*.76)+'px';c.style.top=(90+m[2]*.76)+'px';dy.textContent=m[1].toFixed?Math.round(m[1])+', '+Math.round(550-m[2]):'';put(m[3]);
   tl.forEach(b=>b.classList.toggle('on',b.dataset.k==m[4]));ly.innerHTML=`<i style="background:${LC[m[5]]}"></i>${m[5]}`;po.textContent=m[4];pl.textContent=m[5]}));
  const end=+ms.dataset.end;later(end,()=>put('Comando: PLOTAR  PDF · QD-03_R01-01.pdf'));
  later(end+900,()=>put('Prancha gerada e enviada para a assinatura do engenheiro responsável.'))},
 h:()=>{let t=400;const mv=[],E=[],Q=[],ms={};
  const K=2.3,seg=(d,x,y,dt,cmd,tool,lay,cls,arr=E)=>{arr.push(`<path class="f dr ${cls}" pathLength="1" data-t="${t}" d="${d}"/>`);mv.push([t,x,y,cmd,tool,lay]);t+=dt*K};
  const T=(x,y,s,o={})=>{const e=`<text class="f${o.c?' '+o.c:''}" data-t="${t}" x="${x}" y="${y}" text-anchor="${o.a||'start'}" font-size="${o.z||7}" font-weight="${o.w||400}">${s}</text>`;return o.r?`<g transform="rotate(-90 ${x} ${y})">${e}</g>`:e};
  const tx=(x,y,s,o={},dt=25,arr=E)=>{arr.push(T(x,y,s,o));mv.push([t,x,y,'TEXTO  "'+s+'"','Texto','Textos']);t+=dt*K};
  const ts=(x,y,s,o={},arr=E)=>arr.push(T(x,y,s,o));
  const L=(x1,y1,x2,y2,dt=40,lay='Unifilar',cls='q',arr)=>seg(`M${x1} ${y1}L${x2} ${y2}`,x2,y2,dt,`LINHA  próximo ponto: ${x2},${550-y2}`,'Linha',lay,cls,arr);
  const brk=(x,y,n)=>`M${x} ${y}v6M${x-3} ${y+3}l6 6M${x+3} ${y+3}l-6 6M${x} ${y+22}l-8 -13M${x} ${y+22}V${y+n}`;
  const INS=(d,x,y,nome,dt=45,lay='Equipamentos',cls='qb',arr)=>seg(d,x,y,dt,`INSERIR  bloco "${nome}"  ponto: ${x},${550-y}`,'Inserir',lay,cls,arr);
  const RT=(x,y,w,h,lay,cls,dt=60,arr)=>seg(`M${x} ${y}h${w}v${h}h${-w}Z`,x+w,y+h,dt,`RETANGULO  canto oposto: @${w},${h}`,'Retângulo',lay,cls,arr);
  const cloud=(x,y,w,h)=>{const n=Math.max(1,Math.round(w/9)),m=Math.max(1,Math.round(h/9)),a=w/n,b=h/m;let d=`M${x} ${y}`;
   for(let i=0;i<n;i++)d+=`a${a/2} ${a/2} 0 0 1 ${a} 0`;for(let i=0;i<m;i++)d+=`a${b/2} ${b/2} 0 0 1 0 ${b}`;for(let i=0;i<n;i++)d+=`a${a/2} ${a/2} 0 0 1 ${-a} 0`;for(let i=0;i<m;i++)d+=`a${b/2} ${b/2} 0 0 1 0 ${-b}`;return d};
  const REV=(x,y,w,h,tx0,ty0)=>{seg(cloud(x,y,w,h)+`M${tx0} ${ty0}l6 -10l6 10Z`,x+w,y,90,'NUVEMREV  objeto: alteração R01','Polilinha','Revisões','qr');ts(tx0+6,ty0-2.2,'1',{a:'middle',z:6.5,c:'rv'})};
  /* ---------- unifilar ---------- */
  tx(250,34,'DIAGRAMA UNIFILAR · QD-03',{a:'middle',w:600,z:10});
  L(250,42,250,70);ts(256,56,'Alimentador 3#240(240)T120 mm² · EPR 0,6/1 kV');
  INS(brk(250,70,30),250,100,'Disjuntor caixa moldada 3P');ts(262,84,'QF1 · 3P 400 A · 36 kA',{w:600});
  seg('M34 104H462',462,104,120,'LINHA  barramento: 34,446 a 462,446','Linha','Unifilar','q bb');ts(66,99,'Barramento 3F+N+PE · 380/220 V · 60 Hz',{z:6.5});
  L(44,104,44,120);INS('M39 120h10v18h-10ZM44 123v10M41 130l3 4 3-4M44 138v8M37 146h14M40 149h8M43 152h2',44,138,'DPS classe II');ts(44,164,'DPS II',{a:'middle',w:600});ts(44,172,'4P 20 kA',{a:'middle',z:6});
  const CI=[['B1','Bomba 1 · 30 cv','3P 63 A · 16 mm²',1],['B2','Bomba 2 · 30 cv','3P 63 A · 16 mm²',1],['B3','Bomba 3 · 30 cv','3P 63 A · 16 mm²',1],['B4','Bomba 4 · 30 cv','3P 63 A · 16 mm²',1],['B5','Bomba 5 · 25 cv (nova)','3P 50 A · 10 mm²',1],
   ['C1','Iluminação · fase C','1P 16 A · 2,5 mm²',0],['C2','Tomadas oficina · fase A','1P 32 A · 6 mm²',0],['C3','Tomadas · fase B','1P 20 A · 4 mm²',0],['C4','Reserva','removido em campo',2],['C5','Aquecedor · fase B','1P 16 A · 2,5 mm²',0],['C6','Aquecedor de passagem · C','1P 40 A · 10 mm²',0]];
  CI.forEach((c,i)=>{const x=84+i*34;L(x,104,x,124,30);INS(brk(x,124,38),x,162,c[3]==1?'Disjuntor 3P':'Disjuntor 1P',30);
   if(c[3]==1){L(x,162,x,172,20);INS(`M${x+7} 180a7 7 0 1 1 -14 0a7 7 0 1 1 14 0`,x,180,'Motor trifásico',25);ts(x,183,'M',{a:'middle',z:7,w:600})}
   else if(c[3]==0){L(x,162,x,176,20);INS(`M${x-3} 172l3 5 3-5`,x,177,'Carga',20)}
   ts(x+1,300,c[0]+' · '+c[1],{r:1,w:600,z:6.8});ts(x+10,300,c[2],{r:1,z:6.3})});
  t+=200;ms.rev=t;REV(26,112,36,46,52,112);REV(218,44,190,50,404,46);REV(204,118,36,186,228,118);REV(340,118,36,186,364,118);
  /* ---------- vista frontal ---------- */
  tx(575,34,'VISTA FRONTAL · ESC. 1:10',{a:'middle',w:600,z:10});ms.vf=t;
  RT(515,50,120,160,'Vista frontal','qf',80);RT(523,58,104,144,'Vista frontal','qf',60);
  INS('M559 64h32v34h-32ZM569 78h12v8h-12Z',575,81,'QF1 400 A',45,'Vista frontal','qf');ts(575,73,'QF1',{a:'middle',z:5.5});
  [104,107,110].forEach(y=>L(527,y,623,y,25,'Vista frontal','qf'));
  L(527,131,623,131,25,'Vista frontal','qf');L(527,166,623,166,25,'Vista frontal','qf');
  INS('M528 121h16v20h-16ZM532 121v20M536 121v20M540 121v20',536,131,'DPS',35,'Vista frontal','qf');
  for(let i=0;i<5;i++)INS(`M${548+i*15} 121h13v20h-13Z`,554+i*15,131,'B'+(i+1),25,'Vista frontal','qf');
  for(let i=0;i<6;i++)INS(`M${528+i*12} 156h10v20h-10Z`,533+i*12,166,'C'+(i+1),22,'Vista frontal',i==3?'qf dsh':'qf');
  ts(538,148,'DPS',{a:'middle',z:5});ts(584,148,'B1 a B5',{a:'middle',z:5});ts(563,183,'C1 a C6',{a:'middle',z:5});
  seg('M515 222H635M515 217v10M635 217v10',635,222,100,'COTALINEAR  horizontal: 600','Cota','Cotas','qd');ts(575,233,'600',{a:'middle',z:7});
  seg('M647 50V210M642 50h10M642 210h10',647,210,100,'COTALINEAR  vertical: 800','Cota','Cotas','qd');ts(658,130,'800',{a:'middle',z:7,r:1});
  ts(575,246,'Profundidade 250 mm · porta omitida',{a:'middle',z:6.3});
  t+=300;mv.push([t,0,0,'PRANCHA']);t+=500;ms.pr=t;
  /* ---------- prancha ---------- */
  RT(4,4,912,542,'Carimbo','q',60,Q);RT(14,14,892,522,'Carimbo','q',60,Q);
  for(let i=0;i<6;i++){ts(14+i*148.7+74,11.5,i+1,{a:'middle',z:6.5},Q);if(i)Q.push(`<path class="f dr q" pathLength="1" data-t="${t}" d="M${14+i*148.7} 4V14M${14+i*148.7} 536V546"/>`)}
  ['A','B','C','D'].forEach((l,i)=>ts(9,14+i*130.5+66,l,{a:'middle',z:6.5},Q));
  /* notas e legenda */
  tx(680,34,'NOTAS',{w:600,z:8},25,Q);
  ['1. Projeto refeito a partir da inspeção de 08/12/2026:','    fotos, termograma e correntes medidas.','2. Instalação conforme ABNT NBR 5410.','3. Alterações da revisão R01 marcadas com nuvem','    e triângulo 1.','4. Cabos de cobre, isolação EPR 90 °C.','5. Reapertar os bornes da fase C: termografia','    com 82,7 °C em 08/12/2026.','6. Correntes por fase após a redistribuição','    dos circuitos C2, C3 e C5.'].forEach((s,i)=>tx(680,48+i*11,s,{z:6.8},18,Q));
  tx(680,172,'LEGENDA',{w:600,z:8},25,Q);
  Q.push(`<path class="f dr q" pathLength="1" data-t="${t}" d="${brk(690,180,26)}"/><path class="f dr q" pathLength="1" data-t="${t}" d="M685 214h10v14h-10ZM690 216v8M688 222l2 3 2-3"/><path class="f dr q" pathLength="1" data-t="${t}" d="M697 243a7 7 0 1 1 -14 0a7 7 0 1 1 14 0"/><path class="f dr q" pathLength="1" data-t="${t}" d="M690 256v6M683 262h14M686 265h8M689 268h2"/><path class="f dr qr" pathLength="1" data-t="${t}" d="${cloud(684,278,14,12)}"/>`);
  ts(690,246,'M',{a:'middle',z:7,w:600},Q);
  [['Disjuntor',196],['Dispositivo de proteção contra surtos (DPS)',224],['Motor trifásico',246],['Aterramento',265],['Alteração da revisão R01',287]].forEach(r=>ts(706,r[1],r[0],{z:6.8},Q));t+=200;
  /* quadro de cargas */
  ms.qc=t;tx(30,320,'QUADRO DE CARGAS · QD-03 · 380/220 V',{w:600,z:8.5},25,Q);
  const CX=[34,62,196,232,284,330,368,406],CH=['Circ.','Descrição','kW','Disjuntor','Cabo','A (A)','B (A)','C (A)'];
  const RW=[['B1','Bomba 1 · 30 cv','22,0','3P 63 A','16 mm²','45','45','45'],['B2','Bomba 2 · 30 cv','22,0','3P 63 A','16 mm²','45','45','45'],['B3','Bomba 3 · 30 cv','22,0','3P 63 A','16 mm²','45','45','45'],['B4','Bomba 4 · 30 cv','22,0','3P 63 A','16 mm²','45','45','45'],['B5','Bomba 5 · 25 cv (nova)','18,4','3P 50 A','10 mm²','41','41','41'],
   ['C1','Iluminação','2,6','1P 16 A','2,5 mm²','','','12'],['C2','Tomadas oficina','6,6','1P 32 A','6 mm²','30','',''],['C3','Tomadas casa de bombas','3,1','1P 20 A','4 mm²','','14',''],['C4','Reserva (removido em campo)','','','','','',''],['C5','Aquecedor','2,4','1P 16 A','2,5 mm²','','11',''],['C6','Aquecedor de passagem','7,7','1P 40 A','10 mm²','','','35']];
  seg('M30 326h400v182h-400ZM30 339h400M30 495h400M58 326v182M190 326v182M226 326v182M278 326v182M326 326v182M364 326v182M402 326v182',430,508,140,'TABELA  quadro de cargas · 13 linhas × 8 colunas','Tabela','Carimbo','q',Q);
  const cell=(r,y,w)=>r.forEach((v,k)=>{if(v)ts(k>=5?CX[k]+20:k==2?CX[k]+26:CX[k],y,v,{a:k>=5||k==2?'end':'start',z:7,w},Q)});
  cell(CH,335,600);RW.forEach((r,i)=>{cell(r,350+i*13,400);mv.push([t,200,350+i*13,'TABELA  linha '+r[0]+' · '+r[1],'Tabela','Textos']);t+=70});
  cell(['','Total','128,8','QF1 400 A','240 mm²','251','246','268'],504,600);t+=60;
  tx(30,522,'Desequilíbrio entre fases: 5% (referência de projeto: até 10%) · Demanda calculada: 128,8 kW',{z:7},25,Q);
  /* revisões */
  ms.rv=t;seg('M600 326h290v52h-290ZM600 339h290M600 352h290M630 326v52M690 326v52M860 326v52',890,378,100,'TABELA  revisões','Tabela','Carimbo','q',Q);
  [['Rev.','Data','Descrição','Por',600],['R00','2019','Emissão inicial','—',400],['R01','08/12/2026','Adequação ao campo, ver nuvens 1:','IA',400]].forEach((r,i)=>{const y=335+i*13;ts(604,y,r[0],{w:r[4]},Q);ts(634,y,r[1],{w:r[4]},Q);ts(694,y,r[2],{w:r[4]},Q);ts(864,y,r[3],{w:r[4]},Q)});
  ts(694,374,'B5, C4, DPS, alimentador e fases',{},Q);t+=200;
  /* carimbo */
  ms.cb=t;seg('M600 386h290v144h-290ZM600 410h290M600 432h290M600 456h290M600 480h290M672 432v24M745 432v24M817 432v24M745 456v24',890,530,160,'TABELA  carimbo','Tabela','Carimbo','q',Q);
  [['ZIG MOBILE · ZIG ELECTRON',604,402,600,9.5],['QD-03 · Casa de bombas',886,402,400,7.5,'end'],['Título: diagrama unifilar, vista frontal e quadro de cargas',604,424,400,7.3],
   ['Prancha 01/01',604,447,400,7.3],['Revisão R01',676,447,600,7.3],['Escala indicada',749,447,400,7.3],['08/12/2026',821,447,400,7.3],
   ['Desenho: agente de quadros',604,471,400,7.3],['Verificação: agente de normas',749,471,400,7.3],['Aprovação: engenheiro responsável',604,494,600,7.3],['CREA nº',604,522,400,7.3]].forEach(c=>tx(c[1],c[2],c[0],{w:c[3],z:c[4],a:c[5]||'start'},60,Q));
  Q.push(`<path class="f dr q" pathLength="1" data-t="${t}" d="M640 522H760"/><text class="f rd" data-t="${t+200}" x="886" y="522" text-anchor="end" font-size="7.3">assinatura pendente</text>`);t+=600;
  /* zoom para leitura */
  const Z=[[[34,22,440,290],'unifilar'],[[24,312,412,218],'quadro de cargas'],[[594,318,300,216],'revisões e carimbo']];
  ms.zm=t;Z.forEach(z=>{mv.push([t,z[0],z[1],'ZOOM']);t+=2800});mv.push([t,null,'','ZOOM']);t+=1400;
  SC_DUR=t+2600;
  SC[SC.length-1].f=[[300,'10:12','QD-03_R00.dwg salvo como R01'],[600,'10:13','Unifilar: alimentador, QF1 e 11 circuitos'],[ms.rev,'10:14','Revisões marcadas: B5, C4, DPS e alimentador'],[ms.vf,'10:15','Vista frontal com cotas'],[ms.pr,'10:16','Prancha 01: notas e legenda'],[ms.qc,'10:17','Quadro de cargas: desequilíbrio de 5%'],[ms.cb,'10:18','Revisões e carimbo; NBR 5410 sem pendências'],[t,'10:19','PDF gerado para o engenheiro assinar']];
  const ic={Linha:'<path d="M3 15L15 3"/>',Polilinha:'<path d="M2 14l5-9 4 6 5-8"/>',Círculo:'<circle cx="9" cy="9" r="6"/>',Retângulo:'<rect x="3" y="5" width="12" height="8"/>',Mover:'<path d="M9 2v14M2 9h14"/>',Copiar:'<rect x="2" y="2" width="9" height="9"/><rect x="7" y="7" width="9" height="9"/>',Aparar:'<path d="M3 3l12 12M3 15L9 9"/>',Espelhar:'<path d="M9 2v14M3 5l4 4-4 4zM15 5l-4 4 4 4z"/>',Texto:'<path d="M4 15L9 3l5 12M6 11h6"/>',Cota:'<path d="M2 12h14M2 9v6M16 9v6M5 6h8"/>',Tabela:'<rect x="2" y="3" width="14" height="12"/><path d="M2 7h14M2 11h14M8 3v12"/>',Inserir:'<rect x="3" y="3" width="12" height="12"/><path d="M9 6v6M6 9h6"/>',Criar:'<rect x="3" y="3" width="12" height="12"/>'};
  const bt=k=>`<span data-k="${k}"><svg viewBox="0 0 18 18" width="18" height="18">${ic[k]}</svg>${k}</span>`;
  const gp=(n,ks)=>`<div class="g"><div>${ks.map(bt).join('')}</div><small>${n}</small></div>`;
  return `<div class="ab cadt" style="left:0;top:0;width:960px"><b>QD-03_R01.dwg</b><em>Agente de quadros desenhando · agente de normas revisando</em></div>`+
  `<div class="ab rb" style="left:0;top:24px;width:960px"><p class="rt"><span class="on">Início</span><span>Inserir</span><span>Anotar</span><span>Vista</span><span>Gerenciar</span><span>Saída</span></p><div class="pn2">${gp('Desenho',['Linha','Polilinha','Círculo','Retângulo'])}${gp('Modificar',['Mover','Copiar','Aparar','Espelhar'])}${gp('Anotação',['Texto','Cota','Tabela'])}<div class="g"><div><span class="lyr"><i style="background:#e8e8e8"></i>Unifilar</span></div><small>Camadas</small></div>${gp('Bloco',['Inserir','Criar'])}</div></div>`+
  `<div class="ab ms" data-end="${ms.zm+Z.length*2800+800}" style="left:0;top:90px;width:780px;height:418px"><svg viewBox="0 0 920 550" style="position:absolute;left:40px;top:0;width:699px;height:418px;overflow:hidden" font-family="Segoe UI,Arial,sans-serif"><defs><pattern id="gd" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2b333c" stroke-width="1"/></pattern></defs><rect class="grid" x="-60" y="0" width="1040" height="550" fill="url(#gd)"/><g class="zg"><rect class="paper" x="0" y="0" width="920" height="550" fill="#fff"/>${E.join('')}${Q.join('')}</g></svg><svg class="ucs" viewBox="0 0 40 40" width="40" height="40"><path d="M6 34H32" stroke="#e05555" stroke-width="2"/><path d="M6 34V8" stroke="#55c055" stroke-width="2"/><text x="10" y="12" font-size="9" fill="#9aa">Y</text><text x="28" y="31" font-size="9" fill="#9aa">X</text></svg></div>`+
  `<div class="ab prp" style="left:780px;top:90px;width:180px;height:418px"><p class="h">Propriedades</p><dl><dt>Objeto</dt><dd class="o">Nenhum</dd><dt>Camada</dt><dd class="l">Unifilar</dd><dt>Cor</dt><dd>PorCamada</dd><dt>Tipo de linha</dt><dd>Contínua</dd><dt>Escala</dt><dd>1:10</dd></dl><p class="h">Camadas</p><p class="ly"><i style="background:#e8e8e8"></i>Unifilar</p><p class="ly"><i style="background:#f2d14b"></i>Equipamentos</p><p class="ly"><i style="background:#4fc8e8"></i>Vista frontal</p><p class="ly"><i style="background:#6fd36f"></i>Cotas</p><p class="ly"><i style="background:#ff6b6b"></i>Revisões</p><p class="ly"><i style="background:#e8e8e8"></i>Textos</p><p class="ly"><i style="background:#e8e8e8"></i>Carimbo</p></div>`+
  `<div class="ab tbs" style="left:0;top:508px;width:960px"><span class="on">Modelo</span><span>Prancha 01</span><span>+</span></div>`+
  `<div class="ab cmd" style="left:0;top:530px;width:960px;height:50px"></div>`+
  `<div class="ab stb" style="left:0;top:580px;width:960px"><span>MODELO</span><span class="on">GRADE</span><span class="on">SNAP</span><span class="on">ORTO</span><span>POLAR</span><span class="on">OSNAP</span><span>1:10</span><em>mm · NBR 5410</em></div>`+
  `<div class="ab xh" data-mv='${JSON.stringify(mv)}' style="left:${40+250*.76}px;top:${90+42*.76}px"><i></i><em>250, 508</em></div>`}}
];
let SC_DUR=0;const DUR=[10000,8500,8500,9000,10000,10500,13500];
let cur=-1,tm=[];
const later=(ms,fn)=>tm.push(setTimeout(fn,RM?0:ms));
function show(n){
 tm.forEach(clearTimeout);tm=[];cur=n;const s=SC[n];
 cv.innerHTML=s.h();if(SC_DUR){DUR[n]=SC_DUR;SC_DUR=0}
 side.querySelector('.k').innerHTML='Passo '+(n+1)+' de '+SC.length+' · QD-03, casa de bombas';
 side.querySelector('h3').textContent=s.t;side.querySelector('.d').textContent=s.d;
 side.querySelector('ol').innerHTML=s.f.map(e=>`<li data-t="${e[0]}"><time>${e[1]}</time><span>${e[2]}</span></li>`).join('');
 stp.forEach((li,k)=>{li.classList.remove('on');if(k===n){void li.offsetWidth;li.classList.add('on');li.querySelector('i').style.animationDuration=DUR[n]+'ms'}});
 /* linhas das etiquetas */
 let svg='';cv.querySelectorAll('.tg[data-p]').forEach(t=>{const[x,y]=t.dataset.p.split(',').map(Number),L=t.offsetLeft,T=t.offsetTop,w=t.offsetWidth,h=t.offsetHeight;
  const ax=L>x?L:L+w,ay=T+h/2>y+60?T:T+h<y-60?T+h:T+h/2;const at=+t.dataset.t;
  svg+=`<path class="f dr" pathLength="1" data-t="${at}" d="M${x} ${y}L${ax} ${ay}" stroke="#102b30" stroke-width="1.3" fill="none"/><circle class="f ring" data-t="${at-200}" cx="${x}" cy="${y}" r="9" fill="none" stroke="#102b30" stroke-width="2"/><circle class="f" data-t="${at-200}" cx="${x}" cy="${y}" r="3.5" fill="#102b30"/>`});
 if(svg)cv.insertAdjacentHTML('beforeend',`<svg class="ov" viewBox="0 0 960 600">${svg}</svg>`);
 cv.querySelectorAll('[data-t]').forEach(e=>later(+e.dataset.t,()=>e.classList.add('in')));
 side.querySelectorAll('ol li').forEach(e=>later(+e.dataset.t,()=>e.classList.add('in')));
 const c=cv.querySelector('.cu');if(c){later(+c.dataset.t,()=>{const[x,y]=c.dataset.to.split(',');c.style.left=x+'px';c.style.top=y+'px'})}
 if(s.go)s.go(later);
 if(!RM)later(DUR[n],()=>show((n+1)%SC.length));
}
stp.forEach((li,k)=>li.querySelector('button').addEventListener('click',()=>show(k)));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();show(0)}},{threshold:.25}).observe(E);
}

/* ---------- Zig Clean: iPhone ---------- */
const C=document.getElementById('clx');
if(C){
const sc=[...C.querySelectorAll('.cl-s')],hand=C.querySelector('.cl-hand'),rip=C.querySelector('.cl-rip'),nav=C.querySelector('.cl-nav'),
 stp=[...C.querySelectorAll('.cl-steps li')],K=320/390,O=12;
const P=(x,y)=>[O+x*K,O+(44+y)*K];
let tm=[];const at=(ms,fn)=>tm.push(setTimeout(fn,ms));
const mv=(x,y,vis=1)=>{const[X,Y]=P(x,y);hand.style.transform=`translate(${X-88}px,${Y-20}px)`;hand.style.opacity=vis};
const tap=(x,y)=>{const[X,Y]=P(x,y);rip.style.left=X+'px';rip.style.top=Y+'px';rip.classList.remove('go');void rip.offsetWidth;rip.classList.add('go');hand.classList.add('tap');setTimeout(()=>hand.classList.remove('tap'),220)};
const sOn=n=>stp.forEach((li,k)=>{li.classList.remove('on');if(k===n){void li.offsetWidth;li.classList.add('on')}});
const go=(n,inst)=>{sc.forEach((s,k)=>{s.classList.toggle('inst',!!inst);s.classList.toggle('on',k===n);s.classList.toggle('out',k<n)});
 stp.forEach((li,k)=>{li.classList.remove('on');if(k===n){void li.offsetWidth;li.classList.add('on')}})};
const rec=[...C.querySelectorAll('.cl-rec')],cam=C.querySelector('.cl-cam'),ci=[...cam.querySelectorAll('img')],lb=cam.querySelector('.cl-lb'),tmr=cam.querySelector('.cl-tm');
let iv=0;const tset=n=>tmr.lastChild.textContent='00:0'+n;
const ai=C.querySelector('.cl-ai'),ck=ai.querySelector('.cl-ck'),res=ai.querySelector('.cl-res'),dp=ai.querySelector('.cl-dp'),ex=C.querySelector('.cl-ex');
const EX=[{n:'limpeza aceita',img:1,ck:[[1,'Chão sem papéis e sem lixo'],[1,'Cadeiras alinhadas nas mesas'],[1,'Mesas livres'],[1,'Lixeira esvaziada']],
  r:[1,'Limpeza aceita','Registrada às 09:52 com os dois vídeos.']},
 {n:'limpeza mal feita',img:2,ck:[[0,'Chão sem papéis e sem lixo','papéis perto da entrada'],[1,'Cadeiras alinhadas nas mesas'],[1,'Mesas livres'],[0,'Lixeira esvaziada','lixeira cheia, com lixo ao redor'],[0,'Corredor livre','caixas no caminho']],
  r:[0,'Limpeza rejeitada','Volta para a equipe refazer. O fiscal é avisado.']}];
let ei=0;
const open=k=>{const j=k?EX[ei].img:0;ci.forEach((im,i)=>{im.classList.remove('on');if(i===j){void im.offsetWidth;im.classList.add('on')}});lb.textContent=(k?'Depois':'Antes')+' · Open Space';let n=0;tset(0);clearInterval(iv);iv=setInterval(()=>tset(++n),1000);cam.classList.add('on')};
const close=k=>{clearInterval(iv);cam.classList.remove('on');rec[k].classList.add('off')};
const valid=()=>{const e=EX[ei];dp.src=ci[e.img].getAttribute('src');ck.innerHTML=e.ck.map(c=>`<li class="${c[0]?'ok':'no'}"><b>${c[0]?'✓':'✕'}</b><span>${c[1]}${c[2]?'<small>'+c[2]+'</small>':''}</span></li>`).join('');
 res.className='cl-res '+(e.r[0]?'ok':'no');res.innerHTML=e.r[1]+'<small>'+e.r[2]+'</small>';ai.classList.add('on');sOn(3);
 [...ck.children].forEach((li,i)=>at(500+i*500,()=>li.classList.add('in')));at(600+e.ck.length*500,()=>res.classList.add('in'))};
const fit=()=>{const st=C.querySelector('.cl-stage'),w=C.querySelector('.cl-wrap').clientWidth-32;st.style.setProperty('--k',Math.max(.55,Math.min(1,(innerHeight-190)/700,w/344)).toFixed(3))};
fit();addEventListener('resize',fit);
function loop(){
 tm.forEach(clearTimeout);tm=[];clearInterval(iv);cam.classList.remove('on');ai.classList.remove('on');
 ex.textContent='Exemplo '+(ei+1)+' de 2 · '+EX[ei].n;
 rec.forEach(r=>r.classList.remove('off'));go(0,1);mv(470,900,0);
 at(500,()=>mv(315,624));at(1600,()=>tap(315,624));at(2000,()=>go(1));
 at(2900,()=>mv(195,330));at(4000,()=>tap(195,330));at(4400,()=>go(2));
 at(5200,()=>mv(110,497));at(6200,()=>tap(110,497));at(6400,()=>open(0));
 at(6900,()=>mv(195,720));at(8900,()=>tap(195,720));at(9100,()=>close(0));
 at(9700,()=>mv(280,497));at(10700,()=>tap(280,497));at(10900,()=>open(1));
 at(11400,()=>mv(195,720));at(13400,()=>tap(195,720));at(13600,()=>close(1));
 at(13900,()=>{mv(470,900,0);valid()});
 at(20500,()=>{ei=(ei+1)%2;loop()});
}
if(RM){go(2,1);rec.forEach(r=>r.classList.add('off'));hand.style.display='none';valid()}
else new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();loop()}},{threshold:.3}).observe(C);
}
/* ---------- Topo: avisos ---------- */
const F=document.getElementById('feed');
if(F){
const ol=F.querySelector('ol'),M='midia/';
const VAP='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#eef1f4"/><path d="M0 20H64M0 44H64M22 0V64M46 0V64" stroke="#fff" stroke-width="5"/><path d="M12 52C20 44 18 34 30 32S44 22 52 12" fill="none" stroke="#2b5c95" stroke-width="3"/><circle cx="12" cy="52" r="4" fill="#102b30"/><circle cx="52" cy="12" r="4" fill="#102b30"/></svg>');
const EV=[
 ['#zig-clean',M+'clean-parcial.jpg','Zig Clean','Open Space, Apoio 3','A IA rejeitou a limpeza: papéis no chão e lixeira cheia','cr','Refazer'],
 ['#zig-actives',M+'actives-passo3-p.jpg','Zig Actives','Sala de reunião 2','Capacitor do compressor enfraquecendo. Troca agendada antes da quebra','wa','Antes da quebra'],
 ['#zig-electron',M+'electron-campo.jpg','Zig Electron','QD-03, casa de bombas','O quadro não bate com o projeto: 3 divergências encontradas','in','Projeto R01'],
 ['#vap',VAP,'VAP','Saída das 17:30','Carona aceita, com foto de quem dirige, do carro e da placa','ok','Registrada'],
 ['#zig-clean',M+'clean-depois.jpg','Zig Clean','Auditório','A IA aceitou a limpeza, com vídeo do antes e do depois','ok','Aceita'],
 ['#zig-electron',M+'electron-termica.jpg','Zig Electron','QD-03, casa de bombas','Fase C a 82,7 °C. Não conformidade enviada ao gestor','cr','Crítica'],
 ['#zig-actives',M+'actives-passo1-p.jpg','Zig Actives','Almoxarifado','Tubo congelando na evaporadora. Manutenção avisada','wa','Alerta']];
let k=0,mn=9*60+12;
const row=(e,h)=>{const li=document.createElement('li');li.innerHTML=`<a href="${e[0]}"><img class="th" src="${e[1]}" alt="" loading="lazy"><span><span class="m"><span><b>${e[2]}</b> · ${e[3]}</span><span>${h}</span></span><span class="t">${e[4]}</span><span class="sl ${e[5]}">${e[6]}</span></span></a>`;return li};
const hh=()=>{mn+=2+(k%3);return String(Math.floor(mn/60)).padStart(2,'0')+':'+String(mn%60).padStart(2,'0')};
for(let i=0;i<4;i++){ol.prepend(row(EV[k%EV.length],hh()));k++}
const add=()=>{const li=row(EV[k%EV.length],hh());k++;li.classList.add('new');ol.prepend(li);void li.offsetWidth;li.classList.remove('new');li.classList.add('hot');setTimeout(()=>li.classList.remove('hot'),1800);
 while(ol.children.length>5)ol.lastChild.remove()};
if(!RM){let t=setInterval(add,2800);document.addEventListener('visibilitychange',()=>{clearInterval(t);if(!document.hidden)t=setInterval(add,2800)})}
}
})();
