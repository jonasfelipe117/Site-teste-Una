const root = document.querySelector('#app');
const STORE = 'una-rea-v12:';

const modules = [
  { id: 'inicio', label: 'Início', icon: '⌂', group: 'Clínica' },
  { id: 'agenda', label: 'Agenda', icon: '▦', group: 'Clínica' },
  { id: 'pacientes', label: 'Pacientes', icon: '♙', group: 'Clínica' },
  { id: 'financeiro', label: 'Financeiro', icon: 'R$', group: 'Gestão' },
  { id: 'clinica', label: 'Dados da clínica', icon: '⚙', group: 'Gestão' },
  { id: 'anna', label: 'Anna IA', icon: '✦', group: 'Relacionamento' },
  { id: 'atendimento', label: 'Atendimento', icon: '◉', group: 'Relacionamento' },
  { id: 'documentos', label: 'Documentos', icon: '▤', group: 'Gestão' },
  { id: 'pagamentos', label: 'Pagamentos', icon: '▣', group: 'Gestão' },
  { id: 'planos', label: 'Planos e assinatura', icon: '♧', group: 'Gestão' },
  { id: 'marketing', label: 'Marketing', icon: '◇', group: 'Relacionamento' },
  { id: 'comunidade', label: 'Comunidade', icon: '◎', group: 'Relacionamento' },
];

const seed = {
  patients: [
    { name: 'Pessoa 01', phone: '(00) 00000-0000', email: 'pessoa01@example.local', status: 'Ativo', created: 'Demonstração' },
    { name: 'Pessoa 02', phone: '(00) 00000-0000', email: 'pessoa02@example.local', status: 'Ativo', created: 'Demonstração' },
    { name: 'Pessoa 03', phone: '(00) 00000-0000', email: 'pessoa03@example.local', status: 'Inativo', created: 'Demonstração' },
  ],
  appointments: [
    { patient: 'Pessoa 01', service: 'Avaliação', professional: 'Profissional A', date: 'Hoje', time: '09:00', duration: '60 min', status: 'Confirmado' },
    { patient: 'Pessoa 02', service: 'Retorno', professional: 'Profissional B', date: 'Hoje', time: '10:30', duration: '30 min', status: 'Aguardando' },
    { patient: 'Pessoa 03', service: 'Consulta', professional: 'Profissional A', date: 'Hoje', time: '14:00', duration: '45 min', status: 'Confirmado' },
  ],
  transactions: [
    { description: 'Consulta demonstrativa', category: 'Atendimento', type: 'Entrada', amount: '0,00', date: 'Hoje', status: 'Recebido' },
    { description: 'Despesa demonstrativa', category: 'Operacional', type: 'Saída', amount: '0,00', date: 'Hoje', status: 'Pago' },
  ],
  messages: [
    { contact: 'Pessoa 01', subject: 'Confirmação de horário', channel: 'Demonstração', status: 'Aguardando' },
    { contact: 'Pessoa 02', subject: 'Informação de atendimento', channel: 'Demonstração', status: 'Respondido' },
  ],
  documents: [
    { title: 'Ficha de cadastro', category: 'Cadastro', status: 'Modelo em branco' },
    { title: 'Termo de consentimento', category: 'Termos', status: 'Modelo em branco' },
  ],
  campaigns: [],
  payments: [],
};

const tableSchemas = {
  patients: { title: 'Pacientes', columns: [['name','Nome'],['phone','Telefone'],['email','E-mail'],['status','Situação'],['created','Cadastro']], create: 'Adicionar paciente', fields: [['name','Nome','text'],['phone','Telefone','tel'],['email','E-mail','email'],['status','Situação','select',['Ativo','Inativo']]] },
  appointments: { title: 'Agenda', columns: [['time','Horário'],['patient','Paciente'],['service','Procedimento'],['professional','Profissional'],['duration','Duração'],['status','Status']], create: 'Novo agendamento', fields: [['patient','Paciente','select',['Pessoa 01','Pessoa 02','Pessoa 03']],['service','Procedimento','text'],['professional','Profissional','select',['Profissional A','Profissional B']],['date','Data','date'],['time','Horário','time'],['duration','Duração','select',['30 min','45 min','60 min']],['status','Status','select',['Aguardando','Confirmado','Concluído','Cancelado']]] },
  transactions: { title: 'Lançamentos', columns: [['description','Descrição'],['category','Categoria'],['type','Tipo'],['amount','Valor demonstrativo'],['date','Data'],['status','Status']], create: 'Novo lançamento', fields: [['description','Descrição','text'],['category','Categoria','select',['Atendimento','Operacional','Pessoal','Outro']],['type','Tipo','select',['Entrada','Saída']],['amount','Valor (R$)','number'],['date','Data','date'],['status','Status','select',['Previsto','Recebido','Pago']]] },
  messages: { title: 'Atendimento', columns: [['contact','Contato'],['subject','Assunto'],['channel','Canal'],['status','Status']], create: 'Novo atendimento', fields: [['contact','Contato','select',['Pessoa 01','Pessoa 02','Pessoa 03']],['subject','Assunto','text'],['channel','Canal','select',['WhatsApp (simulado)','Telefone','Presencial']],['status','Status','select',['Aguardando','Respondido','Concluído']]] },
  documents: { title: 'Documentos', columns: [['title','Documento'],['category','Categoria'],['status','Situação']], create: 'Criar modelo', fields: [['title','Nome do documento','text'],['category','Categoria','select',['Cadastro','Termos','Clínico','Outro']],['status','Situação','select',['Modelo em branco','Rascunho']]] },
  campaigns: { title: 'Marketing', columns: [['title','Campanha'],['channel','Canal'],['status','Situação']], create: 'Criar campanha', fields: [['title','Nome da campanha','text'],['channel','Canal','select',['E-mail (simulado)','WhatsApp (simulado)']],['status','Situação','select',['Rascunho','Agendada']]] },
  payments: { title: 'Pagamentos', columns: [['description','Descrição'],['method','Forma'],['amount','Valor demonstrativo'],['status','Situação']], create: 'Registrar pagamento simulado', fields: [['description','Descrição','text'],['method','Forma de pagamento','select',['Cartão simulado','Pix simulado','Dinheiro']],['amount','Valor (R$)','number'],['status','Situação','select',['Pendente','Concluído']]] },
};

function read(key) {
  try { const saved = localStorage.getItem(STORE + key); return saved === null ? structuredClone(seed[key] || []) : JSON.parse(saved); }
  catch { return structuredClone(seed[key] || []); }
}
function write(key, rows) { localStorage.setItem(STORE + key, JSON.stringify(rows)); }
function esc(value = '') { return String(value).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }
function path() { return location.hash.replace(/^#\/?/, '') || 'inicio'; }
function navLink(item, active) { return `<a class="nav-link ${active === item.id ? 'active' : ''}" href="#/${item.id}"><span class="nav-icon">${item.icon}</span><span>${esc(item.label)}</span></a>`; }
function shell(content, active, title) {
  const groups = [...new Set(modules.map(m => m.group))];
  root.innerHTML = `<aside class="sidebar"><a class="brand" href="#/inicio"><span class="brand-symbol">C</span><span class="brand-text"><b>Clínica</b><small>MEN</small></span></a><div class="clinic-switch"><span class="clinic-avatar">U</span><span><b>MEN Clínica</b><small>Ambiente local</small></span><span class="switch-arrow">⌄</span></div><div class="nav-scroll">${groups.map(group => `<section class="nav-group"><p>${esc(group)}</p>${modules.filter(m => m.group === group).map(m => navLink(m,active)).join('')}</section>`).join('')}</div><div class="sidebar-foot"><span class="online-dot"></span> Réplica local · modo demonstração</div></aside><main class="workspace"><header class="topbar"><button class="mobile-toggle" aria-label="Menu">☰</button><div class="top-search"><span>⌕</span><input id="global-search" placeholder="Buscar no sistema" aria-label="Buscar no sistema" /></div><div class="top-actions"><button class="top-icon" aria-label="Notificações">♧</button><button class="help-button">Ajuda</button><span class="avatar">U</span></div></header><section class="page"><div class="breadcrumb">Clínica <span>/</span> ${esc(title)}</div>${content}<footer>Una REA V1 · réplica demonstrativa independente · dados fictícios</footer></section></main><div class="toast" role="status" aria-live="polite"></div>`;
  root.querySelector('.mobile-toggle')?.addEventListener('click', () => root.querySelector('.sidebar').classList.toggle('open'));
  root.querySelector('#global-search')?.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) { location.hash = '#/pacientes'; root.dataset.search = e.target.value.trim(); } });
}

function heading(title, sub, action = '') { return `<div class="page-heading"><div><p class="eyebrow">MEN EXPERTS · REA</p><h1>${esc(title)}</h1><p class="subtitle">${esc(sub)}</p></div>${action}</div>`; }
function button(text, action, style = 'primary') { return `<button class="btn ${style}" data-action="${esc(action)}">${esc(text)}</button>`; }
function dashboard() {
  const appts = read('appointments');
  const cards = [['↑','Entradas','R$ 0,00','blue'],['↓','Saídas','R$ 0,00','pink'],['◉','Saldo','R$ 0,00','green'],['▦','Agendamentos','3','purple']];
  const rows = appts.slice(0,5).map(a=>`<tr><td>${esc(a.time)}</td><td><b>${esc(a.patient)}</b></td><td>${esc(a.service)}</td><td>${esc(a.professional)}</td><td><span class="pill ${a.status==='Confirmado'?'good':'wait'}">${esc(a.status)}</span></td></tr>`).join('');
  const content = `${heading('Visão geral','Resumo da rotina da sua clínica.',button('＋ Novo agendamento','new-appointment'))}<div class="demo-banner"><span class="banner-icon">ⓘ</span><div><b>Modo demonstração</b><p>Este painel usa somente registros fictícios. Nenhum prontuário ou dado da conta original foi importado.</p></div></div><section class="metric-grid">${cards.map(([icon,label,value,color])=>`<article class="metric-card"><span class="metric-icon ${color}">${icon}</span><div><small>${label}</small><strong>${value}</strong><span class="metric-note">no período selecionado</span></div><button class="metric-more" aria-label="Mais opções">···</button></article>`).join('')}</section><div class="dashboard-columns"><section class="panel"><div class="panel-title"><div><h2>Fluxo de caixa</h2><p>Visão demonstrativa do período</p></div><select aria-label="Período"><option>Mensal</option><option>Semanal</option><option>Diária</option><option>Anual</option></select></div><div class="cash-tabs"><span class="chosen">Entradas</span><span>Entradas previstas</span><span>Saídas</span><span>Saldo</span></div><div class="chart-area"><div class="chart-grid"><i></i><i></i><i></i><i></i></div><div class="chart-bars">${[30,55,39,68,48,78,58,38,64,48,72,44].map(h=>`<span style="height:${h}%"></span>`).join('')}</div><div class="chart-labels"><span>01</span><span>05</span><span>10</span><span>15</span><span>20</span><span>25</span><span>30</span></div></div><div class="chart-legend"><span><i class="dot purple-dot"></i>Entradas</span><span><i class="dot gray-dot"></i>Saídas</span><b>R$ 0,00</b></div></section><section class="panel appointments-card"><div class="panel-title"><div><h2>Agendamentos das próximas 24h</h2><p>Agenda local de demonstração</p></div><a href="#/agenda" class="text-link">Ver agenda</a></div><div class="appointment-list">${appts.slice(0,4).map(a=>`<div class="appointment-item"><span class="appointment-time">${esc(a.time)}</span><span class="appointment-mark">●</span><div><b>${esc(a.patient)} · ${esc(a.service)}</b><small>${esc(a.professional)} · ${esc(a.duration)}</small></div></div>`).join('')}</div></section></div><section class="panel dashboard-table"><div class="panel-title"><div><h2>Agenda de hoje</h2><p>Informações fictícias para demonstração</p></div><a href="#/agenda" class="text-link">Abrir agenda →</a></div><div class="table-scroll"><table><thead><tr><th>HORÁRIO</th><th>PACIENTE</th><th>PROCEDIMENTO</th><th>PROFISSIONAL</th><th>STATUS</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  shell(content,'inicio','Visão geral');
}

function renderTable(key, active, title, subtitle) {
  const schema=tableSchemas[key], rows=read(key);
  const tableRows=rows.length?rows.map((r,i)=>`<tr>${schema.columns.map(([k])=>`<td>${esc(r[k]??'—')}</td>`).join('')}<td class="actions-cell"><button class="icon-button" data-edit="${i}" aria-label="Editar">✎</button><button class="icon-button delete" data-delete="${i}" aria-label="Remover">×</button></td></tr>`).join(''):`<tr><td colspan="${schema.columns.length+1}" class="empty">Nenhum registro. Adicione um item para começar.</td></tr>`;
  const content=`${heading(title,subtitle,button('＋ '+schema.create,'add:'+key))}<section class="panel data-panel"><div class="list-toolbar"><label class="search-input"><span>⌕</span><input id="list-search" placeholder="Buscar nesta lista"/></label><div>${button('Exportar CSV','export:'+key,'outline')} <button class="btn outline" onclick="window.print()">Imprimir</button></div></div><div class="table-scroll"><table><thead><tr>${schema.columns.map(([,l])=>`<th>${esc(l.toUpperCase())}</th>`).join('')}<th>AÇÕES</th></tr></thead><tbody id="list-body">${tableRows}</tbody></table></div><div class="list-footer">${rows.length} registro(s) local(is) <span>Dados de demonstração</span></div></section>`;
  shell(content,active,title);
  root.querySelector('#list-search')?.addEventListener('input',e=>root.querySelectorAll('#list-body tr').forEach(tr=>tr.hidden=!tr.textContent.toLowerCase().includes(e.target.value.toLowerCase())));
  root.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>editRecord(key,Number(b.dataset.edit))));
  root.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>{const a=read(key);a.splice(Number(b.dataset.delete),1);write(key,a);render();toast('Registro removido apenas da réplica.');}));
}

function fieldHtml([name,label,type='text',options]) {
  if(type==='select') return `<label class="field"><span>${esc(label)}</span><select name="${esc(name)}">${options.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>`;
  return `<label class="field"><span>${esc(label)}</span><input name="${esc(name)}" type="${esc(type)}" ${type==='password'?'autocomplete="new-password"':''} ${type==='number'?'min="0" step="0.01"':''}/></label>`;
}
function openForm(key, existing = null, index = -1) {
  const schema=tableSchemas[key]; if(!schema) return;
  const dialog=document.createElement('dialog'); dialog.className='form-dialog';
  const values=existing||{};
  dialog.innerHTML=`<form id="record-form"><div class="dialog-heading"><div><h2>${existing?'Editar':'Novo'} registro</h2><p>Esta ação só altera os dados locais desta réplica.</p></div><button type="button" class="icon-button" data-close>×</button></div><div class="form-fields">${schema.fields.map(f=>fieldHtml(f)).join('')}</div><div class="dialog-actions"><button class="btn primary" type="submit">Salvar</button><button class="btn outline" type="button" data-close>Cancelar</button></div></form>`;
  document.body.appendChild(dialog);
  dialog.showModal();
  dialog.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  schema.fields.forEach(([name,,type])=>{const input=dialog.querySelector(`[name="${name}"]`); if(input&&values[name]) input.value=values[name];});
  dialog.querySelector('form').addEventListener('submit',e=>{
    e.preventDefault();
    const value=Object.fromEntries(new FormData(e.currentTarget).entries());
    const list=read(key); if(index>=0) list[index]={...list[index],...value}; else list.push(value);
    write(key,list); dialog.close(); render(); toast(existing?'Registro atualizado localmente.':'Registro criado localmente.');
  });
}
function editRecord(key,index){const r=read(key)[index];if(r)openForm(key,r,index);}

function finance() {
  const items=read('transactions');
  const content=`${heading('Financeiro','Acompanhe entradas, saídas e pagamentos da demonstração.',button('＋ Novo lançamento','add:transactions'))}<div class="metric-grid finance-metrics"><article class="metric-card"><span class="metric-icon blue">↑</span><div><small>Entradas recebidas</small><strong>R$ 0,00</strong><span class="metric-note">dados fictícios</span></div></article><article class="metric-card"><span class="metric-icon pink">↓</span><div><small>Saídas pagas</small><strong>R$ 0,00</strong><span class="metric-note">dados fictícios</span></div></article><article class="metric-card"><span class="metric-icon green">◉</span><div><small>Saldo</small><strong>R$ 0,00</strong><span class="metric-note">dados fictícios</span></div></article></div><div class="subnav"><button class="selected">Fluxo de caixa</button><button data-route="financeiro-lista">Lançamentos</button><button data-route="pagamentos">Pagamentos</button></div><section class="panel data-panel"><div class="panel-title"><div><h2>Lançamentos recentes</h2><p>Registros fictícios, sem ligação com contas reais</p></div>${button('Ver todos','financeiro-lista','outline')}</div><div class="table-scroll"><table><thead><tr>${tableSchemas.transactions.columns.map(([,l])=>`<th>${esc(l.toUpperCase())}</th>`).join('')}<th>AÇÕES</th></tr></thead><tbody>${items.map((r,i)=>`<tr>${tableSchemas.transactions.columns.map(([k])=>`<td>${esc(r[k]??'—')}</td>`).join('')}<td><button class="icon-button" data-edit-finance="${i}">✎</button><button class="icon-button delete" data-delete-finance="${i}">×</button></td></tr>`).join('')}</tbody></table></div></section>`;
  shell(content,'financeiro','Financeiro');
  root.querySelectorAll('[data-edit-finance]').forEach(b=>b.addEventListener('click',()=>editRecord('transactions',Number(b.dataset.editFinance))));
  root.querySelectorAll('[data-delete-finance]').forEach(b=>b.addEventListener('click',()=>{let a=read('transactions');a.splice(Number(b.dataset.deleteFinance),1);write('transactions',a);render();toast('Lançamento removido localmente.');}));
}

function agenda() {
  const rows=read('appointments');
  const content=`${heading('Agenda','Organize horários e acompanhe os atendimentos.',button('＋ Novo agendamento','new-appointment'))}<section class="panel calendar-panel"><div class="calendar-toolbar"><div class="calendar-date"><button class="icon-button">‹</button><b>Hoje · demonstração</b><button class="icon-button">›</button></div><div class="calendar-modes"><button class="selected">Dia</button><button>Semana</button><button>Mês</button></div></div><div class="agenda-list">${rows.map((a,i)=>`<article class="agenda-row"><div class="agenda-hour">${esc(a.time)}<small>${esc(a.duration)}</small></div><div class="agenda-line ${i%2?'line-blue':'line-purple'}"></div><div class="agenda-info"><div><b>${esc(a.patient)}</b><span class="pill ${a.status==='Confirmado'?'good':'wait'}">${esc(a.status)}</span></div><p>${esc(a.service)} · ${esc(a.professional)}</p></div><button class="icon-button" data-edit-agenda="${i}">✎</button><button class="icon-button delete" data-delete-agenda="${i}">×</button></article>`).join('')||'<div class="empty">Nenhum agendamento de demonstração.</div>'}</div></section>`;
  shell(content,'agenda','Agenda');
  root.querySelectorAll('[data-edit-agenda]').forEach(b=>b.addEventListener('click',()=>editRecord('appointments',Number(b.dataset.editAgenda))));
  root.querySelectorAll('[data-delete-agenda]').forEach(b=>b.addEventListener('click',()=>{let a=read('appointments');a.splice(Number(b.dataset.deleteAgenda),1);write('appointments',a);render();toast('Agendamento removido localmente.');}));
}

function settings() {
  const content=`${heading('Dados da clínica','Informações de demonstração do espaço de trabalho.')}<section class="panel form-panel"><div class="panel-title"><div><h2>Perfil da clínica</h2><p>Os campos abaixo ficam apenas neste navegador.</p></div></div><form id="clinic-form" class="settings-form"><div class="form-grid">${[['clinicName','Nome da clínica','text'],['phone','Telefone','tel'],['email','E-mail','email'],['address','Endereço','text'],['hours','Horário de atendimento','text'],['timezone','Fuso horário','select',['America/Sao_Paulo','America/Manaus']]].map(fieldHtml).join('')}</div><div class="dialog-actions"><button class="btn primary">Salvar alterações</button><button type="reset" class="btn outline">Limpar</button></div><p class="privacy-note">Não use dados reais de pacientes ou credenciais nesta réplica.</p></form></section><section class="panel"><div class="panel-title"><div><h2>Profissionais e serviços</h2><p>Conteúdo de exemplo</p></div>${button('Gerenciar serviços','services','outline')}</div><div class="service-chips"><span>Profissional A</span><span>Profissional B</span><span>Avaliação</span><span>Consulta</span><span>Retorno</span></div></section>`;
  shell(content,'clinica','Dados da clínica');
  const saved=JSON.parse(localStorage.getItem(STORE+'clinic')||'{}');
  for(const [k,v] of Object.entries(saved)){const el=root.querySelector(`[name="${k}"]`);if(el)el.value=v;}
  root.querySelector('#clinic-form').addEventListener('submit',e=>{e.preventDefault();localStorage.setItem(STORE+'clinic',JSON.stringify(Object.fromEntries(new FormData(e.currentTarget).entries())));toast('Preferências salvas localmente.');});
}

function anna(kind) {
  const isAnna=kind==='anna';
  const content=`${heading(isAnna?'Anna IA':'Central de atendimento',isAnna?'Assistente demonstrativa, sem conexão com serviços externos.':'Caixa de entrada local com conversas fictícias.',isAnna?'':'＋ Novo atendimento')}<div class="assistant-layout"><section class="panel assistant-card"><div class="assistant-head"><span class="assistant-avatar">✦</span><div><b>${isAnna?'Anna — Assistente':'Atendimentos'}</b><small><i class="online-dot"></i> Modo demonstração</small></div></div>${isAnna?`<div class="assistant-welcome"><span>✦</span><h2>Olá! Como posso ajudar?</h2><p>Faça uma pergunta de exemplo sobre a organização da clínica.</p><div class="suggestion-list"><button data-suggestion="Resumo da agenda de demonstração">Resumo da agenda de demonstração</button><button data-suggestion="Como cadastrar um paciente fictício?">Como cadastrar um paciente fictício?</button></div></div><form id="chat-form" class="chat-composer"><input name="message" placeholder="Escreva uma mensagem de demonstração" required/><button class="btn primary">Enviar</button></form><div class="privacy-note">As mensagens não são enviadas à Anna nem a canais externos.</div>`:`<div class="inbox-list">${read('messages').map((m,i)=>`<article class="inbox-item"><span class="inbox-avatar">${esc(m.contact.slice(-2))}</span><div><b>${esc(m.contact)}</b><p>${esc(m.subject)}</p></div><span class="pill ${m.status==='Respondido'?'good':'wait'}">${esc(m.status)}</span><button class="icon-button" data-edit-message="${i}">✎</button></article>`).join('')}</div>`}</section><aside class="panel assistant-side"><h2>O que esta tela faz</h2><p>Prévia local de ferramentas de atendimento e automação.</p><div class="side-feature"><span>◌</span><div><b>Agendamentos</b><small>Fluxo simulado</small></div></div><div class="side-feature"><span>▤</span><div><b>Respostas</b><small>Sem envio de mensagens</small></div></div><div class="side-feature"><span>◈</span><div><b>Integrações</b><small>Desconectadas</small></div></div></aside></div>`;
  shell(content,kind,isAnna?'Anna IA':'Atendimento');
  root.querySelectorAll('[data-suggestion]').forEach(b=>b.addEventListener('click',()=>{const i=root.querySelector('#chat-form input');i.value=b.dataset.suggestion;i.focus();}));
  root.querySelector('#chat-form')?.addEventListener('submit',e=>{e.preventDefault();const input=e.currentTarget.elements.message;const value=input.value.trim();input.value='';toast(value?'A Anna está simulada; nenhuma mensagem foi enviada.':'');});
  root.querySelector('[data-action="＋ Novo atendimento"]')?.addEventListener('click',()=>openForm('messages'));
  root.querySelectorAll('[data-edit-message]').forEach(b=>b.addEventListener('click',()=>editRecord('messages',Number(b.dataset.editMessage))));
}

function staticModule(id) {
  const data={
    documentos:['Documentos','Modelos em branco para organizar documentos da clínica.','documents'],
    pagamentos:['Pagamentos','Registros de pagamento apenas demonstrativos; sem cobranças ou transações.','payments'],
    planos:['Planos e assinatura','Área de planos ilustrativa, sem contratação ou cobrança.',''],
    marketing:['Marketing','Rascunhos locais de campanhas. O envio fica desativado.','campaigns'],
    comunidade:['Comunidade','Espaço de comunidade representado nesta réplica. Nenhum dado externo é carregado.',''],
  }[id];
  if(!data)return;
  if(data[2])return renderTable(data[2],id,data[0],data[1]);
  const content=`${heading(data[0],data[1])}<section class="panel empty-module"><span class="empty-illustration">◎</span><h2>Área de demonstração</h2><p>Este módulo está representado localmente e não se conecta ao serviço original.</p></section>`;
  shell(content,id,data[0]);
}

function toast(message) { if(!message)return;const el=root.querySelector('.toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600); }
function exportCsv(key) { const schema=tableSchemas[key],rows=read(key);const csv='\ufeff'+[schema.columns.map(([,l])=>l).join(';'),...rows.map(r=>schema.columns.map(([k])=>`"${String(r[k]??'').replaceAll('"','""')}"`).join(';'))].join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`una-rea-${key}.csv`;a.click();URL.revokeObjectURL(url);toast('CSV de demonstração gerado.'); }
function render() {
  const id=path();
  if(id==='inicio')return dashboard();
  if(id==='agenda')return agenda();
  if(id==='pacientes')return renderTable('patients','pacientes','Pacientes','Cadastro fictício e pesquisa local de pacientes.');
  if(id==='financeiro')return finance();
  if(id==='financeiro-lista')return renderTable('transactions','financeiro','Lançamentos','Entradas e saídas fictícias.');
  if(id==='clinica')return settings();
  if(id==='anna'||id==='atendimento')return anna(id);
  if(['documentos','pagamentos','marketing','comunidade'].includes(id))return staticModule(id);
  location.hash='#/inicio';
}

root.addEventListener('click',e=>{
  const route=e.target.closest('[data-route]');if(route){location.hash='#/'+route.dataset.route;return;}
  const action=e.target.closest('[data-action]')?.dataset.action;if(!action)return;
  if(action==='new-appointment')return openForm('appointments');
  if(action.startsWith('add:'))return openForm(action.slice(4));
  if(action.startsWith('export:'))return exportCsv(action.slice(7));
  if(action==='services')return toast('Lista de serviços simulada.');
});
window.addEventListener('hashchange',render);
render();
