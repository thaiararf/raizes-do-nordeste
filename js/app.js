//DADOS MOCKADOS
const produtos = [
  { id: 1, nome: "Cuscuz Nordestino", desc: "Com manteiga de garrafa e queijo coalho", preco: 12.90, emoji: "🌽", categoria: "salgados",
    foto: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80" },
  { id: 2, nome: "Tapioca Recheada", desc: "Frango com catupiry ou queijo e presunto", preco: 14.50, emoji: "🫓", categoria: "salgados",
    foto: "https://images.unsplash.com/photo-1676515231566-eb804ac487c1?q=80&w=1943&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&q=80" },
  { id: 3, nome: "Bolo de Macaxeira", desc: "Receita tradicional com coco ralado", preco: 8.00, emoji: "🎂", categoria: "doces",
    foto: "https://images.unsplash.com/photo-1564329298022-58a5dbaa68ed?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&q=80" },
  { id: 4, nome: "Café Passado", desc: "Café coado na hora, grão nordestino", preco: 5.50, emoji: "☕", categoria: "bebidas",
    foto: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80" },
  { id: 5, nome: "Suco de Cajá", desc: "Suco natural da fruta nordestina", preco: 9.00, emoji: "🥤", categoria: "bebidas",
    foto: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&q=80" },
  { id: 6, nome: "Pamonha Doce", desc: "Feita na folha, receita da Dona Francisca", preco: 7.50, emoji: "🌿", categoria: "doces",
    foto: "https://plus.unsplash.com/premium_photo-1661370008635-ed3a0148c3d9?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=400&q=80" },
  { id: 7, nome: "Baião de Dois", desc: "Arroz, feijão de corda e linguiça", preco: 22.90, emoji: "🍚", categoria: "pratos",
    foto: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
  { id: 8, nome: "Café da Manhã Completo", desc: "Cuscuz, tapioca, café e suco", preco: 32.00, emoji: "🍳", categoria: "combos",
    foto: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=400&q=80" },
];

const unidades = [
  { id: "rec-centro", cidade: "Recife", nome: "Centro", endereco: "R. do Bom Jesus, 197 — Centro", horario: "07h–20h", aberta: true },
  { id: "rec-boaviagem", cidade: "Recife", nome: "Boa Viagem", endereco: "Av. Boa Viagem, 1020 — Boa Viagem", horario: "07h–21h", aberta: true },
  { id: "for-meireles", cidade: "Fortaleza", nome: "Meireles", endereco: "Av. Beira Mar, 3450 — Meireles", horario: "08h–20h", aberta: true },
  { id: "sal-barra", cidade: "Salvador", nome: "Barra", endereco: "Av. Sete de Setembro, 2400 — Barra", horario: "08h–19h", aberta: false },
  { id: "jp-centro", cidade: "João Pessoa", nome: "Centro", endereco: "Av. Epitácio Pessoa, 1200 — Centro", horario: "07h–18h", aberta: true },
];

const promocoes = [
  { id: 1, nome: "Combo Nordestão", desc: "Baião de Dois + Suco de Cajá + Sobremesa", precoOriginal: 45.00, precoPromo: 32.90,
    foto: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80", validade: "Hoje até 22h" },
  { id: 2, nome: "Café da Manhã VIP", desc: "Tapioca + Cuscuz + Café passado + Bolo", precoOriginal: 38.00, precoPromo: 24.90,
    foto: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=500&q=80", validade: "Seg–Sex até 11h" },
  { id: 3, nome: "Dupla Tapioca", desc: "2 tapiocas recheadas à sua escolha", precoOriginal: 29.00, precoPromo: 19.90,
    foto: "https://images.unsplash.com/photo-1676515231566-eb804ac487c1?q=80&w=1943&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=500&q=80", validade: "Válido hoje" },
  { id: 4, nome: "Kit Bebidas", desc: "2 sucos naturais de frutas nordestinas", precoOriginal: 18.00, precoPromo: 12.90,
    foto: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=500&q=80", validade: "Hoje até acabar" },
];

let carrinho = [];
let unidadeSelecionada = null;


function initLGPD() {
  const banner = document.getElementById('lgpd-banner');
  if (!banner) return;
  const aceito = localStorage.getItem('lgpd_aceito');
  if (!aceito) setTimeout(() => banner.classList.add('visible'), 800);
}

function aceitarLGPD() {
  localStorage.setItem('lgpd_aceito', 'completo');
  document.getElementById('lgpd-banner').classList.remove('visible');
  mostrarToast('✅ Preferências salvas!', 'sucesso');
}

function recusarLGPD() {
  localStorage.setItem('lgpd_aceito', 'essencial');
  document.getElementById('lgpd-banner').classList.remove('visible');
  mostrarToast('Apenas cookies essenciais ativados.', '');
}


function initHeader() {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
  }
}


function cardHtml(p, onAdd = true) {
  const img = p.foto
    ? `<img src="${p.foto}" alt="${p.nome}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
    : '';
  const fallback = `<span class="emoji-fallback" style="${p.foto ? 'display:none' : ''}">${p.emoji}</span>`;
  const addBtn = onAdd ? `<button class="btn-add" onclick="adicionarAoCarrinho(${p.id})">+ Adicionar</button>` : '';
  return `
    <div class="menu-item">
      <div class="menu-item-img">
        ${img}
        ${fallback}
      </div>
      <div class="menu-item-body">
        <div class="menu-item-name">${p.nome}</div>
        <div class="menu-item-desc">${p.desc}</div>
        <div class="menu-item-footer">
          <span class="menu-item-price">R$ ${p.preco.toFixed(2).replace('.',',')}</span>
          ${addBtn}
        </div>
      </div>
    </div>`;
}


function renderMenuDestaque() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;
  grid.innerHTML = produtos.slice(0, 4).map(p => cardHtml(p)).join('');
}


function renderCardapio(filtro = 'todos') {
  const grid = document.getElementById('cardapio-grid');
  if (!grid) return;
  const lista = filtro === 'todos' ? produtos : produtos.filter(p => p.categoria === filtro);
  grid.innerHTML = lista.map(p => cardHtml(p)).join('');
}

function initFiltros() {
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('ativo'));
      btn.classList.add('ativo');
      renderCardapio(btn.dataset.filtro);
    });
  });
}


function renderSelecaoUnidade() {
  const grid = document.getElementById('unidade-grid');
  if (!grid) return;

  // Recupera última unidade usada
  const salva = localStorage.getItem('unidade_id');

  grid.innerHTML = unidades.map(u => `
    <div class="unidade-card ${salva === u.id ? 'selecionada' : ''}" data-id="${u.id}" onclick="selecionarUnidade('${u.id}')">
      <div class="unidade-cidade">${u.cidade}</div>
      <div class="unidade-nome">📍 ${u.nome}</div>
      <div class="unidade-info">${u.endereco}<br>${u.horario}</div>
      <span class="unidade-status ${u.aberta ? 'aberta' : 'fechada'}">${u.aberta ? '● Aberta agora' : '● Fechada'}</span>
    </div>
  `).join('');

  if (salva) unidadeSelecionada = salva;
  atualizarBotaoUnidade();
}

function selecionarUnidade(id) {
  unidadeSelecionada = id;
  document.querySelectorAll('.unidade-card').forEach(c => {
    c.classList.toggle('selecionada', c.dataset.id === id);
  });
  atualizarBotaoUnidade();
}

function atualizarBotaoUnidade() {
  const btn = document.getElementById('btn-confirmar-unidade');
  if (!btn) return;
  btn.disabled = !unidadeSelecionada;
  btn.textContent = unidadeSelecionada
    ? `Ver cardápio desta unidade →`
    : 'Selecione uma unidade';
}

function confirmarUnidade() {
  if (!unidadeSelecionada) return;
  localStorage.setItem('unidade_id', unidadeSelecionada);
  const u = unidades.find(x => x.id === unidadeSelecionada);
  mostrarToast(`✅ Unidade ${u.cidade} — ${u.nome} selecionada!`, 'sucesso');
  setTimeout(() => { window.location.href = 'cardapio.html'; }, 800);
}


function renderPromocoes() {
  const grid = document.getElementById('promocoes-grid');
  if (!grid) return;
  grid.innerHTML = promocoes.map(p => {
    const desc = p.precoOriginal - p.precoPromo;
    const pct = Math.round((desc / p.precoOriginal) * 100);
    return `
      <div class="promo-card">
        <div class="promo-card-img">
          <img src="${p.foto}" alt="${p.nome}" onerror="this.parentElement.style.background='var(--brand-lt)'">
          <span class="promo-tag">-${pct}% OFF</span>
        </div>
        <div class="promo-card-body">
          <div class="promo-nome">${p.nome}</div>
          <div class="promo-desc">${p.desc}</div>
          <div class="promo-precos">
            <span class="preco-original">R$ ${p.precoOriginal.toFixed(2).replace('.',',')}</span>
            <span class="preco-promo">R$ ${p.precoPromo.toFixed(2).replace('.',',')}</span>
            <span class="preco-economia">Economize R$ ${desc.toFixed(2).replace('.',',')}</span>
          </div>
          <button class="btn-add" style="width:100%" onclick="adicionarPromo(${p.id})">🛒 Aproveitar promoção</button>
          <div class="promo-validade">⏰ ${p.validade}</div>
        </div>
      </div>`;
  }).join('');
}

function adicionarPromo(id) {
  const p = promocoes.find(x => x.id === id);
  if (!p) return;
  mostrarToast(`✅ ${p.nome} adicionado ao carrinho!`, 'sucesso');
}

function initCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  const agora = new Date();
  const meia = new Date(agora);
  meia.setHours(23, 59, 59, 0);
  function tick() {
    const diff = meia - new Date();
    if (diff <= 0) { el.textContent = 'Expirado'; return; }
    const h = String(Math.floor(diff / 3600000)).padStart(2,'0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
    el.textContent = `${h}:${m}:${s}`;
    setTimeout(tick, 1000);
  }
  tick();
}


function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;
  const existe = carrinho.find(i => i.id === id);
  if (existe) { existe.qty++; } else { carrinho.push({ ...produto, qty: 1 }); }
  salvarCarrinho();
  renderCarrinho();
  mostrarToast(`🛒 ${produto.nome} adicionado!`, 'sucesso');
}

function salvarCarrinho() {
  sessionStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function carregarCarrinho() {
  const s = sessionStorage.getItem('carrinho');
  if (s) carrinho = JSON.parse(s);
}

function renderCarrinho() {
  const lista = document.getElementById('carrinho-lista');
  const total = document.getElementById('carrinho-total');
  if (!lista) return;

  if (carrinho.length === 0) {
    lista.innerHTML = '<p style="color:var(--ink-muted);font-size:.88rem;text-align:center;padding:1rem 0;">Carrinho vazio. Adicione itens do cardápio.</p>';
    if (total) total.textContent = 'R$ 0,00';
    return;
  }

  lista.innerHTML = carrinho.map(item => `
    <div class="carrinho-item">
      <span class="carrinho-item-nome">${item.qty}× ${item.nome}</span>
      <span class="carrinho-item-preco">R$ ${(item.preco * item.qty).toFixed(2).replace('.',',')}</span>
    </div>
  `).join('');

  const soma = carrinho.reduce((acc, i) => acc + i.preco * i.qty, 0);
  if (total) total.textContent = `R$ ${soma.toFixed(2).replace('.',',')}`;
}

//PAGAMENTO (mock)
function initPagamento() {
  const btn = document.getElementById('btn-pagar');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (carrinho.length === 0) { mostrarToast('❌ Adicione itens antes de pagar.', 'erro'); return; }
    btn.textContent = 'Processando...';
    btn.disabled = true;
    setTimeout(() => {
      mostrarToast('✅ Pagamento aprovado! Pedido #4766 confirmado.', 'sucesso');
      carrinho = [];
      salvarCarrinho();
      renderCarrinho();
      btn.textContent = 'Confirmar Pagamento';
      btn.disabled = false;
      setTimeout(() => { window.location.href = 'status.html'; }, 1500);
    }, 2200);
  });

  document.querySelectorAll('.pag-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.pag-btn').forEach(x => x.classList.remove('ativo'));
      b.classList.add('ativo');
    });
  });
}


function initLogin() {
  const form = document.getElementById('form-login');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('#email');
    const senha = form.querySelector('#senha');
    let valido = true;

    if (!email.value.includes('@')) { mostrarErro(email, 'Digite um e-mail válido.'); valido = false; } else { limparErro(email); }
    if (senha.value.length < 6) { mostrarErro(senha, 'Senha com no mínimo 6 caracteres.'); valido = false; } else { limparErro(senha); }

    if (valido) {
      mostrarToast('✅ Login realizado com sucesso!', 'sucesso');
      setTimeout(() => window.location.href = '../index.html', 1000);
    }
  });
}


function initCadastro() {
  const form = document.getElementById('form-cadastro');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.querySelector('#nome');
    const email = form.querySelector('#email');
    const senha = form.querySelector('#senha');
    const consentimento = form.querySelector('#consentimento');
    let valido = true;

    if (!nome.value.trim()) { mostrarErro(nome, 'Nome obrigatório.'); valido = false; } else { limparErro(nome); }
    if (!email.value.includes('@')) { mostrarErro(email, 'E-mail inválido.'); valido = false; } else { limparErro(email); }
    if (senha.value.length < 6) { mostrarErro(senha, 'Senha com no mínimo 6 caracteres.'); valido = false; } else { limparErro(senha); }
    if (!consentimento.checked) { mostrarToast('❌ Aceite os termos de privacidade (LGPD) para continuar.', 'erro'); valido = false; }

    if (valido) {
      mostrarToast('✅ Cadastro realizado! Bem-vinda à Raízes!', 'sucesso');
      setTimeout(() => window.location.href = '../index.html', 1200);
    }
  });
}


function mostrarErro(input, msg) {
  input.classList.add('erro');
  const err = input.parentElement.querySelector('.form-error');
  if (err) { err.textContent = msg; err.classList.add('visible'); }
}
function limparErro(input) {
  input.classList.remove('erro');
  const err = input.parentElement.querySelector('.form-error');
  if (err) err.classList.remove('visible');
}

let toastTimer;
function mostrarToast(msg, tipo) {
  let toast = document.getElementById('toast-global');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-global';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${tipo} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  initLGPD();
  initHeader();
  carregarCarrinho();
  renderMenuDestaque();
  renderCardapio();
  initFiltros();
  renderCarrinho();
  initPagamento();
  initLogin();
  initCadastro();
  renderSelecaoUnidade();
  renderPromocoes();
  initCountdown();
});
