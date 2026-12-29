// tela inicial do painel: cartões agrupados por assunto
const GRUPOS=[['Meu espaço',['perfil','conta','foto']],['Enviar',['nova','mural']],['Aprovar',['sol','mod']],['Organizar o site',['cont','rec','org','vinc','arq']],['Sistema',['usu','aud']]];
const INFO={perfil:['👤','Meu perfil','Vulgo, cidade e biografia'],conta:['📋','Minha conta','Senha, cargos e exclusão'],foto:['📸','Minhas fotos','Enviar foto ou logo'],nova:['📤','Enviar cadastro','Pedir inclusão ou correção'],mural:['📣','Mural de avisos','Publicar aviso na página inicial'],
sol:['✅','Solicitações','Pedidos pendentes e respondidos'],mod:['⭐','Fotos e contestações','Aprovar ou retirar imagens'],cont:['✏','Adicionar e editar','MCs, batalhas, edições, histórias e avisos'],rec:['📅','Recesso','Batalhas paradas ou canceladas'],org:['⚔','Organizadores','Quem cuida de cada batalha'],vinc:['🎤','Perfis de MC','Confirmar e ocultar páginas'],arq:['📜','Arquivar perfis','Tirar do Elenco sem apagar histórico'],usu:['🎧','Contas e cargos','Criar, aprovar e bloquear'],aud:['📜','Auditoria','Quem fez o quê']};
function menuInicio(abas){const caixa=$('abas'),area=$('area');caixa.innerHTML='';area.innerHTML='';
const adm=abas.some(a=>a[0]==='cont'),grupos=adm?GRUPOS:[['Meu espaço',['perfil','conta','foto']],['Enviar e acompanhar',['nova','sol','mural']],['Organizar o site',['rec']]];
let volta=$('voltar');if(!volta){volta=document.createElement('div');volta.id='voltar';caixa.after(volta)}volta.innerHTML='';
const inicio=()=>{caixa.hidden=false;volta.innerHTML='';area.innerHTML=''};
grupos.forEach(([g,ids])=>{const meus=ids.map(i=>abas.find(a=>a[0]===i)).filter(Boolean);if(!meus.length)return;caixa.insertAdjacentHTML('beforeend',`<h3>${g}</h3><div class="cartoes"></div>`);
meus.forEach(([id,nome,f])=>{const [ic,t,d]=!adm&&id==='sol'?['✅','Meus pedidos','Acompanhar aprovação ou motivo da recusa']:INFO[id]||['⭐',nome,''],b=document.createElement('button');b.className='cartao';b.dataset.id=id;b.innerHTML=`<span>${ic}</span><b>${t}</b><small>${d}</small>`;
b.onclick=()=>{caixa.hidden=true;volta.innerHTML=`<button class="btn">◀ Voltar ao início</button><h3 class="onde">${t}</h3>`;volta.firstChild.onclick=inicio;area.innerHTML='Carregando…';scrollTo({top:volta.getBoundingClientRect().top+scrollY-20});tenta(f)};caixa.lastElementChild.append(b)})});
caixa.hidden=false;
// números de pendências nos cartões
[['sol','requests?status=in.(pendente,em_analise)'],['mod','fotos?status=eq.pendente']].forEach(([id,u])=>{const c=caixa.querySelector(`[data-id="${id}"]`);if(c)q('/rest/v1/'+u+'&select=id').then(l=>{if(l.length)c.insertAdjacentHTML('beforeend',`<em class="pend">${l.length}</em>`)}).catch(()=>{})})}
