const EDICOES=publicados('edicoes').map(e=>({...e,ano:+String(e.data||'').slice(0,4)||+e.ano||2026}));
const anos=[...new Set([2026,...EDICOES.map(e=>e.ano)])].sort((a,b)=>b-a);$('ano').innerHTML=anos.map(a=>`<option>${a}</option>`).join('');
const jogos=c=>String(c||'').split(';').map(j=>j.split(/\s+x\s+/i).map(t=>t.trim())).filter(j=>j.length===2&&j[0]&&j[1]);
function chaveVisual(e){const J=jogos(e.chave),n=J.length;if(!n||(n&(n+1)))return `<p>${e.chave||''}</p>`;let i=0,o='<div class="arvore">';
for(let q=(n+1)/2;q>=1;q/=2){const pri=q===(n+1)/2;o+=`<div class="fase"><h3>${q===1?'Final':q===2?'Semifinal':q===4?'Quartas':q===8?'Oitavas':'Primeira fase'}</h3><div class="lista">`+J.slice(i,i+=q).map((j,k)=>`<div class="no${pri?'':' entra-no'}${q>1?' sai '+(k%2?'sobe':'desce'):' sai'}"><div class="jogo" role="button" tabindex="0" data-j="${lados(j)}">${j.map(t=>`<span class="${t===e.campeao?'win':''}">${t}</span>`).join('')}</div></div>`).join('')+'</div></div>'}
return o+`<div class="fase"><h3>Campeão</h3><div class="lista"><div class="no entra-no"><div class="jogo campeao">${e.campeao||'-'}</div></div></div></div></div>`}
function estatisticas(l){const S={},s=n=>S[n]||(S[n]={p:0,c:0,v:0,s:0});
l.forEach(e=>{const J=jogos(e.chave),f=J[J.length-1],nomes=new Set(J.flat());if(e.campeao)nomes.add(e.campeao);nomes.forEach(n=>s(n).p++);if(e.campeao)s(e.campeao).c++;
if(f&&f.includes(e.campeao)){s(f.find(t=>t!==e.campeao)).v++;if(J.length>=3)J.slice(-3,-1).flat().filter(t=>!f.includes(t)).forEach(t=>s(t).s++)}});return Object.entries(S).sort((a,b)=>b[1].c-a[1].c||b[1].v-a[1].v||b[1].p-a[1].p)}
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),cidadeDe=b=>b.cidade||'Salvador';
$('fc').innerHTML='<option value="">Todas</option>'+[...new Set(B.map(cidadeDe))].sort().map(c=>`<option>${c}</option>`).join('');
function mostra(){setTimeout(pintaNotas);const nb=norm($('fb').value),mc=norm($('fm2').value),cid=$('fc').value;
const bats=B.filter(b=>norm(b.n).includes(nb)&&(!cid||cidadeDe(b)===cid));
const doAno=EDICOES.filter(e=>e.ano==$('ano').value&&bats.some(b=>b.n===e.batalha)&&(!mc||jogos(e.chave).flat().concat(e.campeao||[]).some(n=>norm(n).includes(mc))));
$('hist').innerHTML=bats.map(b=>{const l=doAno.filter(e=>e.batalha===b.n).sort((a,c)=>String(a.data).localeCompare(String(c.data)));if(mc&&!l.length)return '';return `<details${mc||nb?' open':''}><summary>${b.n} (${l.length})</summary>${l.map(e=>`<div class="ed" data-ed="${norm(e.batalha)}|${e.edicao}"><h3>Edição ${e.edicao}ª${e.tipo&&e.tipo!=='Regular'?' — '+e.tipo:''}</h3><p>${String(e.data||'').split('-').reverse().join('/')}</p>${chaveVisual(e)}<div class="notas"></div></div>`).join('')||'<p>Nenhuma edição registrada ainda.</p>'}</details>`}).join('')||'<p>Nada encontrado com esses filtros.</p>';
const r=estatisticas(doAno).filter(([n])=>norm(n).includes(mc));$('rank').innerHTML=r.length?`<div class="rola"><table><tr><th>MC</th><th>Títulos</th><th>Vice</th><th>Semi</th><th>Participações</th></tr>${r.map(([n,x])=>`<tr><td>${n}</td><td>${x.c}</td><td>${x.v}</td><td>${x.s}</td><td>${x.p}</td></tr>`).join('')}</table></div>`:'<p>Sem resultados para esses filtros.</p>'}
['fb','fm2'].forEach(i=>$(i).oninput=mostra);$('fc').onchange=mostra;
$('ano').onchange=mostra;

let NOTAS=[];
function lados(j){return (Array.isArray(j)?j:String(j).split(/\s+x\s+/i)).map(t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()).sort().join('|')}
function pintaNotas(){const usadas=new Set();document.querySelectorAll('#hist .ed').forEach(ed=>{const l=NOTAS.filter(a=>{const m=a.edicao.match(/^(.*) · Edição (\d+)ª$/);return m&&`${norm(m[1])}|${m[2]}`===ed.dataset.ed});l.forEach(a=>usadas.add(a));
ed.querySelector('.notas').innerHTML=l.length?`<h3>Notas dos jurados</h3><p class="m">Toque num confronto da chave. Opinião de cada jurado, não é o resultado oficial.</p>${l.map(a=>`<details class="nota" data-j="${lados(a.confronto)}"><summary>${a.confronto} · ${a.jurado_nome}</summary><p>${a.resultado.replace(/ \| /g,'<br>')}</p></details>`).join('')}`:'';
ed.querySelectorAll('.jogo[data-j]').forEach(j=>j.classList.toggle('tem-nota',l.some(a=>lados(a.confronto)===j.dataset.j)))});
const resto=NOTAS.filter(a=>!/ · Edição \d+ª$/.test(a.edicao));$('av').innerHTML=resto.length?`<details><summary>Avaliações antigas sem edição ligada</summary>${resto.map(a=>`<p><b>${a.edicao} · ${a.confronto}</b><br>${a.resultado}<br>${a.jurado_nome}</p>`).join('')}</details>`:''}
function abreNota(j){const l=[...j.closest('.ed').querySelectorAll('.nota')].filter(n=>n.dataset.j===j.dataset.j);if(!l.length)return toast('Nenhum jurado avaliou este confronto');l.forEach(n=>{n.open=true;n.classList.add('pisca');setTimeout(()=>n.classList.remove('pisca'),2500)});l[0].scrollIntoView({behavior:'smooth',block:'center'})}
$('hist').addEventListener('click',e=>{const j=e.target.closest('.jogo[data-j]');if(j)abreNota(j)});
$('hist').addEventListener('keydown',e=>{const j=e.target.closest('.jogo[data-j]');if(j&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abreNota(j)}});
mostra();
api('/rest/v1/avaliacoes?select=jurado_nome,edicao,confronto,resultado&order=id.desc&limit=500').then(l=>{NOTAS=limpo(l);pintaNotas()}).catch(()=>{});