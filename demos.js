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
function UNI(r01){
 const br=[['B1','3F'],['B2','3F'],['B3','3F'],['B4','3F'],['C1','C'],['C2',r01?'A':'C'],['C3',r01?'B':'C'],['C4','A'],['C5',r01?'B':'C'],['C6','B']];
 if(r01)br.splice(4,0,['B5','3F']);
 const n=br.length,w=400;let k=0;const d=()=>` class="f dr" pathLength="1" data-t="${900+(k++)*90}"`;
 let s=`<svg viewBox="0 0 ${w} 240" font-family="Segoe UI,system-ui,sans-serif" font-size="11"><path${d()} d="M${w/2} 8V34M${w/2} 60V84M30 84H${w-30}" stroke="#1f2a37" stroke-width="2" fill="none"/>`;
 s+=`<rect x="${w/2-9}" y="34" width="18" height="26" fill="#fff" stroke="#1f2a37" stroke-width="1.5"/><text x="${w/2+14}" y="51" fill="#1f2a37" font-weight="600">QF1 400 A</text><text x="${w/2+8}" y="20" fill="#5d6876">Alimentador 240 mm²</text>`;
 s+=`<path${d()} d="M44 84V100" stroke="#1f2a37" stroke-width="1.5"/><rect class="f" data-t="2600" x="36" y="100" width="16" height="20" fill="#e8f1fc" stroke="#2f7de1" stroke-width="1.5"/><text class="f" data-t="2600" x="44" y="134" text-anchor="middle" fill="#1f4f86">DPS</text>`;
 br.forEach((b,i)=>{const x=78+i*((w-108)/(n-1)),nw=r01&&(b[0]=='B5'||['C2','C3','C5'].includes(b[0]));
  s+=`<path${d()} d="M${x} 84V150M${x} 170V196" stroke="#1f2a37" stroke-width="1.5" fill="none"/><rect x="${x-6}" y="150" width="12" height="20" fill="${nw?'#e8f1fc':'#fff'}" stroke="${nw?'#2f7de1':'#1f2a37'}" stroke-width="1.3"/><text x="${x}" y="212" text-anchor="middle" fill="#1f2a37" font-weight="600">${b[0]}</text><text x="${x}" y="228" text-anchor="middle" fill="${nw?'#1f4f86':'#5d6876'}">${b[1]}</text>`});
 return s+'</svg>'}
function BARS(w,h,t0,mini){
 const ph=[['A',212,251],['B',198,246],['C',355,268]],base=h-(mini?22:44),top=mini?14:30,sc=v=>(base-top)*v/400,bw=mini?22:52,gap=mini?(w-60)/3:(w-100)/3;
 let s=`<svg viewBox="0 0 ${w} ${h}" font-family="Segoe UI,system-ui,sans-serif" font-size="${mini?10:12.5}">`;
 if(!mini)for(let v=0;v<=400;v+=100){const y=base-sc(v);s+=`<path d="M48 ${y}H${w-12}" stroke="#e6e9ed"/><text x="40" y="${y+4}" text-anchor="end" fill="#8a95a3">${v}</text>`}
 ph.forEach((p,i)=>{const x=(mini?30:80)+i*gap;
  s+=`<rect class="f bar" data-t="${t0+i*200}" x="${x}" y="${base-sc(p[1])}" width="${bw}" height="${sc(p[1])}" fill="${p[0]=='C'?'#c0392b':'#13243a'}"/>`;
  s+=`<text class="f" data-t="${t0+600+i*200}" x="${x+bw/2}" y="${base-sc(p[1])-6}" text-anchor="middle" fill="#1f2a37" font-weight="600">${p[1]}</text>`;
  if(!mini){s+=`<rect class="f bar" data-t="${t0+3000+i*200}" x="${x+bw+6}" y="${base-sc(p[2])}" width="${bw}" height="${sc(p[2])}" fill="#9dbbe0"/><text class="f" data-t="${t0+3600+i*200}" x="${x+bw*1.5+6}" y="${base-sc(p[2])-6}" text-anchor="middle" fill="#1f4f86">${p[2]}</text>`}
  s+=`<text x="${x+(mini?bw/2:bw+3)}" y="${base+(mini?14:22)}" text-anchor="middle" fill="#1f2a37" font-weight="600">${mini?p[0]:'Fase '+p[0]}</text>`});
 const ya=base-sc(255);
 s+=`<path class="f" data-t="${t0+1200}" d="M${mini?20:48} ${ya}H${w-12}" stroke="#d99413" stroke-dasharray="5 4" stroke-width="1.5"/>`;
 if(!mini)s+=`<text class="f" data-t="${t0+1200}" x="${w-14}" y="${ya-7}" text-anchor="end" fill="#8a6212">média 255 A</text>`;
 return s+'</svg>'}

const SC=[
{t:'A foto bate com o projeto?',d:'O eletricista fotografa o quadro aberto e envia. O agente reconhece cada componente e compara com o projeto original.',
 f:[[400,'09:42','Foto do QD-03 recebida'],[2000,'09:42','12 componentes reconhecidos'],[3000,'09:42','Projeto R00, de 2019, localizado'],[4600,'09:43','3 divergências entre a foto e o projeto'],[6400,'09:43','Pedido ao eletricista: medir as correntes']],
 h:()=>{const X=300,Y=24,W=460,H=345,P=k=>pt(Q.foto[k],X,Y,W,H);
  return PH(36,40,'09:42',`<h4>QD-03 · foto do quadro</h4><img class="f" data-t="150" src="${M}electron-foto.jpg" alt="" style="height:150px;object-fit:cover">`+msg(300,'Foto do QD-03 com a porta aberta.',1)+msg(2200,'recebida. Comparando com o projeto R00.')+msg(6400,'3 divergências. Meça as correntes das fases.'))+
  ab(X,Y,W,H,600,`<img src="${M}electron-foto.jpg" alt=""><i class="fl"></i><i class="f scan" data-t="900"></i>`,'pn ph0')+
  TG(P('qf1'),784,60,2800,'Disjuntor geral','foto 400 A · projeto 350 A',sl('wa','Divergente'))+
  TG(P('dps'),784,160,3500,'DPS','não aparece na foto',sl('cr','Ausente'))+
  TG(P('b4'),784,260,4200,'Circuito trifásico','um a mais que no projeto',sl('wa','A mais'))+
  ab(X,388,636,0,4800,`<table><tr><th>Item</th><th>Projeto R00</th><th>Foto de campo</th><th>Situação</th></tr>
  <tr class="f" data-t="5000"><td>Disjuntor geral QF1</td><td>3P 350 A</td><td>3P 400 A</td><td>${sl('wa','Divergente')}</td></tr>
  <tr class="f" data-t="5300"><td>DPS classe II</td><td>previsto</td><td>não encontrado</td><td>${sl('cr','Ausente')}</td></tr>
  <tr class="f" data-t="5600"><td>Circuitos trifásicos</td><td>4 (B1 a B4)</td><td>5</td><td>${sl('wa','A mais')}</td></tr>
  <tr class="f" data-t="5900"><td>Circuitos bifásicos</td><td>6 (C1 a C6)</td><td>6</td><td>${sl('ok','Confere')}</td></tr></table>`,'pn')}},
{t:'As cargas estão balanceadas?',d:'Termografia com a Fluke iSee e correntes medidas com o alicate. O agente acha a fase sobrecarregada e simula a correção.',
 f:[[1600,'09:47','Termografia: fase C a 82,7 °C'],[2600,'09:48','Correntes: A 212 · B 198 · C 355 A'],[4000,'09:48','Fase C 39% acima da média'],[6000,'09:49','Mover C2, C3 e C5 reduz para 5%'],[7600,'09:50','B5 mede 41 A: carga fora do projeto']],
 h:()=>PH(36,14,'09:47',`<h4>Termografia · Fluke iSee</h4><div class="th"><img class="f rv" data-t="500" src="${M}electron-termica.jpg" alt=""><span class="f x" data-t="1500" style="left:63%;top:40%">⌖ 82,7 °C</span><span class="bb"><span>ε 0,95</span><span>fase C · QD-03</span></span></div>
  <table class="cur"><tr class="f" data-t="2300"><td>Fase A</td><td>212 A</td></tr><tr class="f" data-t="2500"><td>Fase B</td><td>198 A</td></tr><tr class="f" data-t="2700"><td>Fase C</td><td><b style="color:#a32d22">355 A</b></td></tr><tr class="f" data-t="2900"><td>Neutro</td><td>149 A</td></tr></table>`+
  msg(4300,'fase C quente e acima das outras. Meça o circuito B5.')+msg(7300,'B5: 41 A por fase.',1),1)+
  ab(300,14,636,404,1800,`<div class="hd"><b>Corrente por fase</b> · medido <i class="k1"></i> e após redistribuir <i class="k2"></i></div>${BARS(636,366,2400)}`,'pn')+
  ab(600,90,0,0,4100,`<b>Desequilíbrio 39%</b>referência de projeto: até 10%`,'tg')+
  ab(770,90,0,0,6600,`<b>Simulado: 5%</b>após mover C2, C3 e C5`,'tg')+
  ab(300,436,636,0,5400,`<table><tr><th>Circuito</th><th>Fase hoje</th><th>Proposta do agente</th></tr><tr class="f" data-t="5600"><td>C2 Tomadas</td><td>C</td><td>A</td></tr><tr class="f" data-t="5800"><td>C3 Tomadas</td><td>C</td><td>B</td></tr><tr class="f" data-t="6000"><td>C5 Aquecedor</td><td>C</td><td>B</td></tr></table>`,'pn')},
{t:'O que mudou desde o projeto?',d:'Modelo 3D do quadro montado com as fotos e o vídeo da inspeção e comparado com o projeto R00, componente por componente.',
 f:[[300,'09:53','Modelo 3D montado com fotos e vídeo'],[1000,'09:54','QF1 trocado: 350 A → 400 A'],[2000,'09:54','Alimentador 185 mm² sem proteção adequada'],[3000,'09:55','DPS classe II do projeto ausente'],[4000,'09:55','B5 Bomba 5, 15 cv, sem previsão'],[5000,'09:56','B1 a B4 conferem com o projeto']],
 h:()=>{const X=0,Y=-32,W=960,H=663,P=k=>pt(Q.campo[k],X,Y,W,H);
  return ab(X,Y,W,H,0,`<img src="${M}electron-campo.jpg" alt="">`,'zm')+
  TG(P('qf1'),70,110,900,'Disjuntor geral trocado','350 A → 400 A',sl('wa','Trocado'))+
  TG(P('alim'),640,40,1900,'Alimentador 185 mm²','o projeto pede 240 mm²',sl('cr','Crítico'))+
  TG(P('dps'),70,330,2900,'DPS','previsto no R00, não instalado',sl('cr','Ausente'))+
  TG(P('b4'),640,440,3900,'Carga nova: B5','Bomba 5 · 15 cv · 41 A',sl('wa','Carga nova'))+
  TG(P('bombas'),640,290,4900,'B1 a B4','conferem com o R00',sl('ok','Confere'))}},
{t:'Existe diagrama unifilar?',d:'Sem unifilar atualizado, ninguém sabe ao certo o que está instalado. O agente decide: atualizar o projeto ou criar um novo.',
 f:[[2000,'09:58','Bolso de documentos vazio'],[3000,'09:58','Projeto R00 existe, mas não confere'],[5200,'09:59','Caminho: revisar o projeto para R01'],[6400,'09:59','Sem projeto, o agente criaria um do zero']],
 h:()=>PH(36,40,'09:58',`<h4>Documentação no local</h4><img class="f" data-t="150" src="${M}electron-foto.jpg" alt="" style="height:170px;object-fit:cover;object-position:14% 62%">`+msg(700,'há diagrama unifilar no bolso da porta?')+msg(1800,'Não. O bolso está vazio.',1))+
  ab(300,30,636,0,2000,`<table><tr><th>Verificação</th><th>Resultado</th><th>Situação</th></tr><tr class="f" data-t="2200"><td>Unifilar afixado no quadro</td><td>bolso da porta vazio</td><td>${sl('cr','Não há')}</td></tr><tr class="f" data-t="2700"><td>Projeto no cadastro do cliente</td><td>R00, de 2019</td><td>${sl('ok','Existe')}</td></tr><tr class="f" data-t="3200"><td>Projeto confere com o campo</td><td>3 divergências e 1 carga nova</td><td>${sl('wa','Desatualizado')}</td></tr></table>`,'pn')+
  ab(300,214,636,0,3600,`<svg viewBox="0 0 820 410" font-family="Segoe UI,system-ui,sans-serif" font-size="17">
  <rect x="270" y="26" width="280" height="56" fill="#13243a"/><text x="410" y="60" text-anchor="middle" fill="#fff" font-weight="600">Existe projeto do quadro?</text>
  <path class="f dr" pathLength="1" data-t="3900" d="M410 82V124H170V170" stroke="#b8c1cc" stroke-width="2.5" fill="none"/>
  <path class="f dr" pathLength="1" data-t="4300" d="M410 124H650V170" stroke="#2f7de1" stroke-width="3" fill="none"/>
  <text class="f" data-t="4000" x="250" y="114" fill="#5d6876">Não</text><text class="f" data-t="4400" x="556" y="114" fill="#1f4f86" font-weight="600">Sim</text>
  <g class="f" data-t="4100"><rect x="30" y="170" width="290" height="150" fill="#fff" stroke="#b8c1cc"/><text x="50" y="206" fill="#1f2a37" font-weight="600">Agente cria o projeto do zero</text><text x="50" y="238" fill="#5d6876">Unifilar, modelo 3D e quadro de</text><text x="50" y="262" fill="#5d6876">cargas a partir da inspeção.</text></g>
  <g class="f" data-t="4700"><rect x="500" y="170" width="290" height="150" fill="#f2f7fd" stroke="#2f7de1" stroke-width="2"/><text x="520" y="206" fill="#1f2a37" font-weight="600">Confere com o campo?</text><text x="520" y="238" fill="#5d6876">Sim: projeto validado.</text><text class="f" data-t="5300" x="520" y="268" fill="#1f4f86" font-weight="600">Não: agente revisa para R01</text><text class="f" data-t="5300" x="520" y="294" fill="#5d6876">(caso do QD-03)</text></g>
  <text class="f" data-t="6000" x="410" y="380" text-anchor="middle" fill="#5d6876">Nos dois casos, o relatório técnico vem antes do projeto.</text></svg>`,'pn')},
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
  ab(300,20,636,0,900,`<table><tr><th>RNC</th><th>Problema</th><th>Gravidade</th><th>Situação</th></tr>${[['001','Alimentador menor que a proteção','cr','Crítica'],['002','DPS não instalado','cr','Alta'],['003','Fase C quente e desequilíbrio','wa','Média'],['004','Carga B5 sem projeto','wa','Média'],['005','Unifilar ausente','in','Baixa']].map((r,i)=>`<tr class="f${i==2?' hl':''}" data-t="${1100+i*300}"><td>${r[0]}</td><td>${r[1]}</td><td>${sl(r[2],r[3])}</td><td>Aberta</td></tr>`).join('')}</table>`,'pn')+
  ab(300,250,636,330,3600,`<div class="hd"><b>RNC-003 · QD-03</b><span>${sl('wa','Média')} ${sl('in','Aberta')}</span></div>
  <div class="ev"><div class="f" data-t="3900"><div class="th2"><img src="${M}electron-termica.jpg" alt=""><span>82,7 °C</span></div><small>Evidência 1 · termografia Fluke iSee</small></div><div class="f" data-t="4200">${BARS(220,120,4300,1)}<small>Evidência 2 · correntes por fase</small></div>
  <dl><dt class="f" data-t="4700">Requisito</dt><dd class="f" data-t="4700">Divisão equilibrada das cargas e proteção contra sobrecarga (NBR 5410).</dd><dt class="f" data-t="5200">Ação corretiva</dt><dd class="f" data-t="5200">Redistribuir C2, C3 e C5 e reapertar as conexões da fase C.</dd><dt class="f" data-t="5700">Responsável · prazo</dt><dd class="f" data-t="5700">Manutenção elétrica · 15 dias</dd><dt class="f" data-t="6400">Fechamento</dt><dd class="f" data-t="6400">Nova termografia e nova medição.</dd></dl></div>`,'pn rnc')},
{t:'Os agentes executam o projeto R01',d:'O projetista trabalha no modelo 3D e no unifilar; o agente de normas revisa cada alteração. Quadro sem projeto? Eles criam um do zero.',
 f:[[400,'10:12','Modelo R01 aberto a partir do campo'],[2600,'10:14','DPS classe II inserido'],[3800,'10:15','B5 Bomba 5 lançado no unifilar'],[4600,'10:17','C2, C3 e C5 redistribuídos'],[5800,'10:19','Revisão NBR 5410 sem pendências'],[7000,'10:21','Prancha, DWG e modelo prontos para o engenheiro']],
 h:()=>{const X=16,Y=46,W=570,H=394,P=k=>pt(Q.campo[k],X,Y,W,H);
  return ab(X,Y,W,H,0,`<img src="${M}electron-campo.jpg" alt=""><img class="f" data-t="2300" src="${M}electron-r01.jpg" alt="">`,'pn xf')+
  ab(X,16,W,0,0,`<b>Modelo 3D · QD-03 R01</b>`,'cap')+
  `<div class="cu ab" data-t="700" style="left:${X+W-60}px;top:${Y+H-40}px" data-to="${P('dps')[0]+6},${P('dps')[1]+6}"><svg viewBox="0 0 22 22" width="22" height="22"><path d="M2 2l7 18 3-7 7-3z" fill="#2f7de1" stroke="#fff" stroke-width="1.5"/></svg><span>Projetista</span></div>`+
  TG(P('dps'),X+20,Y+H+16,2600,'DPS classe II','inserido pelo agente',sl('ok','Feito'))+
  TG(P('b4'),X+300,Y+H+16,3800,'B5 Bomba 5','registrado no R01',sl('ok','Feito'))+
  ab(606,20,330,0,600,`<div class="hd"><b>Unifilar R01</b> · gerado do modelo</div>${UNI(1)}`,'pn')+
  ab(606,272,330,0,1600,`<table><tr><th>Agente</th><th>Tarefa</th><th></th></tr>${[['Normas','Alimentador 240 mm²',2000],['Projetista','DPS classe II',2600],['Projetista','Fases de C2, C3 e C5',4600],['Projetista','B5 Bomba 5',3800],['Normas','Revisão NBR 5410',5800],['Projetista','Prancha, DWG e materiais',7000]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><span class="stt" data-t="${r[2]}"><span class="s0">Em andamento</span>${sl('ok','Feito')}</span></td></tr>`).join('')}</table>`,'pn')}}
];
const DUR=[9500,10000,8000,9000,9000,10000,10500];
let cur=-1,tm=[];
const later=(ms,fn)=>tm.push(setTimeout(fn,RM?0:ms));
function show(n){
 tm.forEach(clearTimeout);tm=[];cur=n;const s=SC[n];
 cv.innerHTML=s.h();
 side.querySelector('.k').innerHTML='Passo '+(n+1)+' de 7 · QD-03, casa de bombas';
 side.querySelector('h3').textContent=s.t;side.querySelector('.d').textContent=s.d;
 side.querySelector('ol').innerHTML=s.f.map(e=>`<li data-t="${e[0]}"><time>${e[1]}</time><span>${e[2]}</span></li>`).join('');
 stp.forEach((li,k)=>{li.classList.remove('on');if(k===n){void li.offsetWidth;li.classList.add('on');li.querySelector('i').style.animationDuration=DUR[n]+'ms'}});
 /* linhas das etiquetas */
 let svg='';cv.querySelectorAll('.tg[data-p]').forEach(t=>{const[x,y]=t.dataset.p.split(',').map(Number),L=t.offsetLeft,T=t.offsetTop,w=t.offsetWidth,h=t.offsetHeight;
  const ax=L>x?L:L+w,ay=T+h/2>y+60?T:T+h<y-60?T+h:T+h/2;const at=+t.dataset.t;
  svg+=`<path class="f dr" pathLength="1" data-t="${at}" d="M${x} ${y}L${ax} ${ay}" stroke="#13243a" stroke-width="1.3" fill="none"/><circle class="f ring" data-t="${at-200}" cx="${x}" cy="${y}" r="9" fill="none" stroke="#13243a" stroke-width="2"/><circle class="f" data-t="${at-200}" cx="${x}" cy="${y}" r="3.5" fill="#13243a"/>`});
 if(svg)cv.insertAdjacentHTML('beforeend',`<svg class="ov" viewBox="0 0 960 600">${svg}</svg>`);
 cv.querySelectorAll('[data-t]').forEach(e=>later(+e.dataset.t,()=>e.classList.add('in')));
 side.querySelectorAll('ol li').forEach(e=>later(+e.dataset.t,()=>e.classList.add('in')));
 const c=cv.querySelector('.cu');if(c){later(+c.dataset.t,()=>{const[x,y]=c.dataset.to.split(',');c.style.left=x+'px';c.style.top=y+'px'})}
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
const VAP='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#eef1f4"/><path d="M0 20H64M0 44H64M22 0V64M46 0V64" stroke="#fff" stroke-width="5"/><path d="M12 52C20 44 18 34 30 32S44 22 52 12" fill="none" stroke="#2b5c95" stroke-width="3"/><circle cx="12" cy="52" r="4" fill="#13243a"/><circle cx="52" cy="12" r="4" fill="#13243a"/></svg>');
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
