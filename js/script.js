document.addEventListener('DOMContentLoaded', () => {

  /* ================= 1. HEADER, SIDEBAR, BUSCA + NOTIFICAÇÕES ================= */
  const siteHeader = document.getElementById('siteHeader');
  const sidebar = document.getElementById('sidebar');
  const notifbar = document.getElementById('notifbar');
  const overlay = document.getElementById('overlay');
  const btnSidebar = document.getElementById('btnSidebar');
  const btnNotif = document.getElementById('btnNotif');
  const notifDot = document.getElementById('notifDot');
  const btnSidebarClose = document.getElementById('btnSidebarClose');
  const btnNotifClose = document.getElementById('btnNotifClose');
  const btnSearchToggle = document.getElementById('btnSearchToggle');
  const searchInput = document.getElementById('searchInput');
  const btnSearchClear = document.getElementById('btnSearchClear');
  const cartDrawer = document.getElementById('cartDrawer');
  const btnCart = document.getElementById('btnCart');
  const btnCartClose = document.getElementById('btnCartClose');
  const sidebarCartLinks = document.querySelectorAll('[data-open-cart]');
  const btnThemeToggle = document.getElementById('btnThemeToggle');
  const themeToggleLabel = document.getElementById('themeToggleLabel');

  const THEME_STORAGE_KEY = 'xadrek_theme';

  const aplicarTema = (tema) => {
    const isDark = tema === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    btnThemeToggle?.setAttribute('aria-checked', String(isDark));
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? 'Modo claro' : 'Modo escuro';
    }
  };

  const temaInicial = (() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignora erro de acesso ao localStorage
    }
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  })();

  aplicarTema(temaInicial);

  btnThemeToggle?.addEventListener('click', () => {
    const proximoTema = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    aplicarTema(proximoTema);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, proximoTema);
    } catch {
      // ignora erro de acesso ao localStorage
    }
  });

  const updateScrollState = () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  const setSearchOpen = (open) => {
    siteHeader?.classList.toggle('search-open', open);
    btnSearchToggle?.setAttribute('aria-expanded', String(open));
    if (open) {
      requestAnimationFrame(() => searchInput?.focus());
    }
  };

  const closeAll = () => {
    sidebar?.classList.remove('open');
    notifbar?.classList.remove('open');
    cartDrawer?.classList.remove('open');
    overlay?.classList.remove('show');
    document.body.classList.remove('no-scroll');
    btnSidebar?.setAttribute('aria-expanded', 'false');
    btnCart?.setAttribute('aria-expanded', 'false');
    setSearchOpen(false);
  };

  const toggleSidebar = () => {
    const willOpen = !sidebar?.classList.contains('open');
    setSearchOpen(false);
    notifbar?.classList.remove('open');
    cartDrawer?.classList.remove('open');
    btnCart?.setAttribute('aria-expanded', 'false');
    sidebar?.classList.toggle('open', willOpen);
    overlay?.classList.toggle('show', willOpen);
    document.body.classList.toggle('no-scroll', willOpen);
    btnSidebar?.setAttribute('aria-expanded', String(willOpen));
  };

  const toggleNotif = () => {
    const willOpen = !notifbar?.classList.contains('open');
    setSearchOpen(false);
    sidebar?.classList.remove('open');
    cartDrawer?.classList.remove('open');
    btnSidebar?.setAttribute('aria-expanded', 'false');
    btnCart?.setAttribute('aria-expanded', 'false');
    notifbar?.classList.toggle('open', willOpen);
    overlay?.classList.toggle('show', willOpen);
    document.body.classList.toggle('no-scroll', willOpen);
    if (willOpen) notifDot?.classList.add('is-read');
  };

  const openCartDrawer = () => {
    setSearchOpen(false);
    sidebar?.classList.remove('open');
    notifbar?.classList.remove('open');
    btnSidebar?.setAttribute('aria-expanded', 'false');
    cartDrawer?.classList.add('open');
    overlay?.classList.add('show');
    document.body.classList.add('no-scroll');
    btnCart?.setAttribute('aria-expanded', 'true');
  };

  const toggleCartDrawer = () => {
    if (cartDrawer?.classList.contains('open')) {
      closeAll();
    } else {
      openCartDrawer();
    }
  };

  btnSearchToggle?.addEventListener('click', () => {
    const willOpen = !siteHeader?.classList.contains('search-open');
    if (willOpen) {
      sidebar?.classList.remove('open');
      notifbar?.classList.remove('open');
      cartDrawer?.classList.remove('open');
      overlay?.classList.remove('show');
      document.body.classList.remove('no-scroll');
      btnSidebar?.setAttribute('aria-expanded', 'false');
      btnCart?.setAttribute('aria-expanded', 'false');
    }
    setSearchOpen(willOpen);
  });

  btnSidebar?.addEventListener('click', toggleSidebar);
  btnNotif?.addEventListener('click', toggleNotif);
  btnCart?.addEventListener('click', toggleCartDrawer);
  btnSidebarClose?.addEventListener('click', closeAll);
  btnNotifClose?.addEventListener('click', closeAll);
  btnCartClose?.addEventListener('click', closeAll);
  overlay?.addEventListener('click', closeAll);

  sidebarCartLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeAll();
    }
  });

  /* ================= 2. CATÁLOGO COMPARTILHADO ================= */
  const criarProduto = (id, nome, categoria, img) => {
    const desconto = 10 + ((id - 1) % 6) * 5;
    const precoAntigo = 1200 + (id - 1) * 150;
    const precoNovo = Math.round(precoAntigo * (1 - desconto / 100));
    return { id, nome, categoria, img, precoAntigo, precoNovo, desconto };
  };

  const categoriaNomes = {
    tudo: 'Destaques',
    roupas: 'Roupas',
    eletronicos: 'Eletrônicos',
    casa: 'Casa',
    beleza: 'Beleza',
    cosmeticos: 'Cosméticos',
    acessorios: 'Acessórios',
    calcado: 'Calçado',
    esportes: 'Esportes',
    brinquedos: 'Brinquedos'
  };

  const categoriaDescricoes = {
    roupas: 'Estilo e conforto para o dia a dia com oferta especial.',
    eletronicos: 'Tecnologia selecionada com entrega rápida e desconto.',
    casa: 'Detalhes práticos e modernos para renovar o seu espaço.',
    beleza: 'Cuidados essenciais em destaque nesta coleção.',
    cosmeticos: 'Fórmulas escolhidas para a sua rotina de cuidados.',
    acessorios: 'Complementos versáteis para elevar qualquer visual.',
    calcado: 'Conforto e durabilidade para acompanhar o seu ritmo.',
    esportes: 'Equipamentos prontos para treino e lazer.',
    brinquedos: 'Diversão garantida para todas as idades.'
  };

  const produtos = [
    criarProduto(1, 'Camisa Casual', 'roupas', 'assets/img/produtos/roupas/produto-1.jpg'),
    criarProduto(2, 'Blusa Feminina', 'roupas', 'assets/img/produtos/roupas/produto-2.jpg'),
    criarProduto(3, 'Calça Jeans', 'roupas', 'assets/img/produtos/roupas/produto-3.jpg'),
    criarProduto(4, 'Moletom Conforto', 'roupas', 'assets/img/produtos/roupas/produto-4.jpg'),
    criarProduto(5, 'Fone de Ouvido', 'eletronicos', 'assets/img/produtos/eletronicos/produto-5.jpg'),
    criarProduto(6, 'Caixa de Som', 'eletronicos', 'assets/img/produtos/eletronicos/produto-6.jpg'),
    criarProduto(7, 'Smartwatch', 'eletronicos', 'assets/img/produtos/eletronicos/produto-7.jpg'),
    criarProduto(8, 'Carregador Rápido', 'eletronicos', 'assets/img/produtos/eletronicos/produto-8.jpg'),
    criarProduto(9, 'Kit Banheiro', 'casa', 'assets/img/produtos/casa/produto-9.jpg'),
    criarProduto(10, 'Vaso Decorativo', 'casa', 'assets/img/produtos/casa/produto-10.jpg'),
    criarProduto(11, 'Organizador', 'casa', 'assets/img/produtos/casa/produto-11.jpg'),
    criarProduto(12, 'Jogo de Toalhas', 'beleza', 'assets/img/produtos/beleza/produto-12.jpg'),
    criarProduto(13, 'Perfume Masculino', 'beleza', 'assets/img/produtos/beleza/produto-13.jpg'),
    criarProduto(14, 'Kit de Maquiagem', 'beleza', 'assets/img/produtos/beleza/produto-14.jpg'),
    criarProduto(15, 'Creme Facial', 'cosmeticos', 'assets/img/produtos/cosmeticos/produto-15.jpg'),
    criarProduto(16, 'Batom Líquido', 'cosmeticos', 'assets/img/produtos/cosmeticos/produto-16.jpg'),
    criarProduto(17, 'Sabonete Premium', 'cosmeticos', 'assets/img/produtos/cosmeticos/produto-17.jpg'),
    criarProduto(18, 'Pulseira Fashion', 'acessorios', 'assets/img/produtos/acessorios/produto-18.jpg'),
    criarProduto(19, 'Óculos de Sol', 'acessorios', 'assets/img/produtos/acessorios/produto-19.jpg'),
    criarProduto(20, 'Carteira Slim', 'acessorios', 'assets/img/produtos/acessorios/produto-20.jpg'),
    criarProduto(21, 'Tênis Esportivo', 'calcado', 'assets/img/produtos/calcado/produto-21.jpg'),
    criarProduto(22, 'Sandália Casual', 'calcado', 'assets/img/produtos/calcado/produto-22.jpg'),
    criarProduto(23, 'Sapato Social', 'calcado', 'assets/img/produtos/calcado/produto-23.jpg'),
    criarProduto(24, 'Chinelo Confort', 'calcado', 'assets/img/produtos/calcado/produto-24.jpg'),
    criarProduto(25, 'Bola de Futebol', 'esportes', 'assets/img/produtos/esportes/produto-25.jpg'),
    criarProduto(26, 'Mochila de Academia', 'esportes', 'assets/img/produtos/esportes/produto-26.jpg'),
    criarProduto(27, 'Suporte para Yoga', 'esportes', 'assets/img/produtos/esportes/produto-27.jpg'),
    criarProduto(28, 'Corda de Pular', 'esportes', 'assets/img/produtos/esportes/produto-28.jpg'),
    criarProduto(29, 'Jogo de Montar', 'brinquedos', 'assets/img/produtos/brinquedos/produto-29.jpg'),
    criarProduto(30, 'Carrinho de Controle', 'brinquedos', 'assets/img/produtos/brinquedos/produto-30.jpg')
  ];

  const formatarPreco = (valor) => {
    return valor.toLocaleString('pt-MZ', { minimumFractionDigits: 2 }) + ' MT';
  };

  /* ================= 2B. CARRINHO (LOCALSTORAGE + SIDEBAR DIREITA) ================= */
  const CART_STORAGE_KEY = 'xadrek_cart';
  const cartCountBadge = document.getElementById('cartCount');
  const cartSubtitle = document.getElementById('cartSubtitle');
  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartSavingsRow = document.getElementById('cartSavingsRow');
  const cartSavings = document.getElementById('cartSavings');
  const cartTotal = document.getElementById('cartTotal');
  const btnCheckout = document.getElementById('btnCheckout');
  const btnClearCart = document.getElementById('btnClearCart');

  let ultimoPedido = null;

  const carregarCarrinho = () => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => item && typeof item.id === 'number' && item.qty > 0);
    } catch {
      return [];
    }
  };

  let carrinho = carregarCarrinho();

  const salvarCarrinho = () => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(carrinho));
    } catch {
      // ignora se o armazenamento estiver bloqueado
    }
  };

  const atualizarBadgeCarrinho = () => {
    const totalItens = carrinho.reduce((acc, item) => acc + item.qty, 0);
    if (cartCountBadge) {
      cartCountBadge.textContent = totalItens > 99 ? '99+' : String(totalItens);
      cartCountBadge.hidden = totalItens === 0;
    }
    if (cartSubtitle) {
      if (ultimoPedido && totalItens === 0) {
        cartSubtitle.textContent = `Pedido #${ultimoPedido.codigo} confirmado`;
      } else if (totalItens === 0) {
        cartSubtitle.textContent = 'Nenhum item selecionado';
      } else {
        cartSubtitle.textContent = totalItens === 1 ? '1 item selecionado' : `${totalItens} itens selecionados`;
      }
    }
  };

  const renderCarrinho = () => {
    atualizarBadgeCarrinho();
    if (!cartBody || !cartFooter) return;

    if (carrinho.length === 0) {
      cartFooter.hidden = true;
      if (ultimoPedido) {
        cartBody.innerHTML = `
          <div class="cart-empty">
            <span class="cart-empty-icon is-success" aria-hidden="true">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            </span>
            <strong>Pedido #${ultimoPedido.codigo} confirmado</strong>
            <p>${ultimoPedido.itens === 1 ? '1 item' : `${ultimoPedido.itens} itens`} · Total de ${formatarPreco(ultimoPedido.total)}. Estamos preparando o seu pedido.</p>
            <button type="button" id="btnContinueShopping">Continuar comprando</button>
          </div>
        `;
      } else {
        cartBody.innerHTML = `
          <div class="cart-empty">
            <span class="cart-empty-icon" aria-hidden="true">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 4h2l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.76L20.5 8H6.2"/>
                <circle cx="9.5" cy="19.5" r="1.25" fill="currentColor" stroke="none"/>
                <circle cx="17.5" cy="19.5" r="1.25" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <strong>Seu carrinho está vazio</strong>
            <p>Adicione produtos da loja para ver os detalhes e finalizar sua compra aqui.</p>
            <button type="button" id="btnContinueShopping">Explorar produtos</button>
          </div>
        `;
      }
      cartBody.querySelector('#btnContinueShopping')?.addEventListener('click', () => {
        ultimoPedido = null;
        closeAll();
        renderCarrinho();
      });
      return;
    }

    ultimoPedido = null;
    cartBody.innerHTML = '';
    let totalNovo = 0;
    let totalAntigo = 0;

    carrinho.forEach((entry) => {
      const produto = produtos.find((p) => p.id === entry.id);
      if (!produto) return;

      const subtotalNovo = produto.precoNovo * entry.qty;
      const subtotalAntigo = produto.precoAntigo * entry.qty;
      totalNovo += subtotalNovo;
      totalAntigo += subtotalAntigo;

      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <div class="cart-item-img">
          <img src="${produto.img}" alt="${produto.nome}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h3 class="cart-item-name">${produto.nome}</h3>
            <button type="button" class="cart-item-remove" data-remove="${produto.id}" aria-label="Remover ${produto.nome}">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/>
              </svg>
            </button>
          </div>
          <span class="cart-item-meta">${categoriaNomes[produto.categoria] || produto.categoria} · -${produto.desconto}%</span>
          <div class="cart-item-bottom">
            <div class="cart-qty" role="group" aria-label="Quantidade de ${produto.nome}">
              <button type="button" data-dec="${produto.id}" aria-label="Diminuir quantidade">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-inc="${produto.id}" aria-label="Aumentar quantidade">+</button>
            </div>
            <div class="cart-item-price">
              <strong>${formatarPreco(subtotalNovo)}</strong>
              <span>${formatarPreco(subtotalAntigo)}</span>
            </div>
          </div>
        </div>
      `;
      cartBody.appendChild(el);
    });

    cartBody.querySelectorAll('[data-inc]').forEach((btn) => {
      btn.addEventListener('click', () => alterarQuantidade(Number(btn.dataset.inc), 1));
    });
    cartBody.querySelectorAll('[data-dec]').forEach((btn) => {
      btn.addEventListener('click', () => alterarQuantidade(Number(btn.dataset.dec), -1));
    });
    cartBody.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removerDoCarrinho(Number(btn.dataset.remove)));
    });

    const economia = Math.max(0, totalAntigo - totalNovo);
    if (cartSavingsRow && cartSavings) {
      cartSavingsRow.hidden = economia <= 0;
      cartSavings.textContent = `- ${formatarPreco(economia)}`;
    }
    if (cartTotal) {
      cartTotal.textContent = formatarPreco(totalNovo);
    }
    cartFooter.hidden = false;
  };

  const adicionarProduto = (id, abrirDrawer = true) => {
    const produto = produtos.find((p) => p.id === id);
    if (!produto) return;
    ultimoPedido = null;
    const existente = carrinho.find((item) => item.id === id);
    if (existente) {
      existente.qty += 1;
    } else {
      carrinho.push({ id, qty: 1 });
    }
    salvarCarrinho();
    renderCarrinho();
    if (abrirDrawer) openCartDrawer();
  };

  const alterarQuantidade = (id, delta) => {
    const item = carrinho.find((entry) => entry.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      carrinho = carrinho.filter((entry) => entry.id !== id);
    }
    salvarCarrinho();
    renderCarrinho();
  };

  const removerDoCarrinho = (id) => {
    carrinho = carrinho.filter((entry) => entry.id !== id);
    salvarCarrinho();
    renderCarrinho();
  };

  btnClearCart?.addEventListener('click', () => {
    carrinho = [];
    ultimoPedido = null;
    salvarCarrinho();
    renderCarrinho();
  });

  btnCheckout?.addEventListener('click', () => {
    if (carrinho.length === 0) return;
    const itens = carrinho.reduce((acc, item) => acc + item.qty, 0);
    const total = carrinho.reduce((acc, item) => {
      const p = produtos.find((prod) => prod.id === item.id);
      return acc + (p ? p.precoNovo * item.qty : 0);
    }, 0);
    const codigo = String(Math.floor(1000 + Math.random() * 9000));
    ultimoPedido = { codigo, itens, total };
    carrinho = [];
    salvarCarrinho();
    renderCarrinho();
  });

  renderCarrinho();

  /* ================= 2C. HISTÓRICO & VISUALIZAÇÃO RÁPIDA ================= */
  const HISTORY_STORAGE_KEY = 'xadrek_history';
  const MAX_HISTORY_ITEMS = 8;

  const carregarHistorico = () => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((id) => typeof id === 'number');
    } catch {
      return [];
    }
  };

  let historicoIds = carregarHistorico();

  const salvarHistorico = () => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historicoIds));
    } catch {
      // ignora se o armazenamento estiver bloqueado
    }
  };

  let onShowcaseUpdate = () => {};

  const registrarVisualizacao = (id) => {
    if (!produtos.some((p) => p.id === id)) return;
    historicoIds = [id, ...historicoIds.filter((itemId) => itemId !== id)].slice(0, MAX_HISTORY_ITEMS);
    salvarHistorico();
    onShowcaseUpdate();
  };

  const limparHistorico = () => {
    historicoIds = [];
    salvarHistorico();
    onShowcaseUpdate();
  };

  const qvModal = document.getElementById('quickViewModal');
  const btnQvClose = document.getElementById('btnQvClose');
  const qvImg = document.getElementById('qvImg');
  const qvDiscount = document.getElementById('qvDiscount');
  const qvCategory = document.getElementById('qvCategory');
  const qvTitle = document.getElementById('qvTitle');
  const qvDesc = document.getElementById('qvDesc');
  const qvPriceNow = document.getElementById('qvPriceNow');
  const qvPriceOld = document.getElementById('qvPriceOld');
  const qvBuyNow = document.getElementById('qvBuyNow');
  const qvAddCart = document.getElementById('qvAddCart');
  let qvProdutoAtualId = null;

  const closeQuickView = () => {
    if (!qvModal || qvModal.hidden) return;
    qvModal.hidden = true;
    document.body.classList.remove('no-scroll');
    qvProdutoAtualId = null;
  };

  const openQuickView = (id) => {
    const produto = produtos.find((p) => p.id === id);
    if (!produto) return;
    registrarVisualizacao(id);
    if (!qvModal) return;

    qvProdutoAtualId = id;
    if (qvImg) {
      qvImg.src = produto.img;
      qvImg.alt = produto.nome;
    }
    if (qvDiscount) qvDiscount.textContent = `-${produto.desconto}%`;
    if (qvCategory) qvCategory.textContent = categoriaNomes[produto.categoria] || produto.categoria;
    if (qvTitle) qvTitle.textContent = produto.nome;
    if (qvDesc) qvDesc.textContent = categoriaDescricoes[produto.categoria] || 'Produto em destaque na Xadrek\'s Store.';
    if (qvPriceNow) qvPriceNow.textContent = formatarPreco(produto.precoNovo);
    if (qvPriceOld) qvPriceOld.textContent = formatarPreco(produto.precoAntigo);

    qvModal.hidden = false;
    document.body.classList.add('no-scroll');
    btnQvClose?.focus();
  };

  btnQvClose?.addEventListener('click', closeQuickView);
  qvModal?.addEventListener('click', (e) => {
    if (e.target === qvModal) closeQuickView();
  });
  qvBuyNow?.addEventListener('click', () => {
    if (qvProdutoAtualId == null) return;
    const id = qvProdutoAtualId;
    closeQuickView();
    adicionarProduto(id, true);
  });
  qvAddCart?.addEventListener('click', () => {
    if (qvProdutoAtualId == null) return;
    const id = qvProdutoAtualId;
    closeQuickView();
    adicionarProduto(id, true);
  });

  window.addToCart = (id) => {
    registrarVisualizacao(id);
    adicionarProduto(id, true);
    onShowcaseUpdate();
  };

  window.buyNow = (id) => {
    registrarVisualizacao(id);
    adicionarProduto(id, true);
    onShowcaseUpdate();
  };

  window.openQuickView = openQuickView;

  /* ================= 3. CAROUSEL DE PRODUTOS POR CATEGORIA ================= */
  const slides = document.getElementById('slides');
  const dotsContainer = document.getElementById('dots');
  const carousel = document.querySelector('.carousel');
  const btnPrev = carousel?.querySelector('.slider-btn.prev');
  const btnNext = carousel?.querySelector('.slider-btn.next');

  let sliderState = {
    totalSlides: 0,
    totalComClone: 0,
    slideAtual: 0,
    intervalo: null,
    isTransitioning: false,
    hasLoop: false
  };

  const getProdutosDoSlider = (categoria) => {
    if (categoria === 'tudo') {
      const vistos = new Set();
      return produtos
        .slice()
        .sort((a, b) => b.desconto - a.desconto)
        .filter((produto) => {
          if (vistos.has(produto.categoria)) return false;
          vistos.add(produto.categoria);
          return true;
        });
    }
    return produtos.filter((produto) => produto.categoria === categoria);
  };

  const criarSlideElement = (produto) => {
    const labelCategoria = categoriaNomes[produto.categoria] || produto.categoria;
    const descricao = categoriaDescricoes[produto.categoria] || 'Produto em destaque na Xadrek\'s Store.';
    const slide = document.createElement('article');
    slide.className = 'slide-item';
    slide.innerHTML = `
      <div class="slide-content">
        <div class="slide-kicker">
          <span>${labelCategoria}</span>
          <span aria-hidden="true">·</span>
          <span class="slide-discount">-${produto.desconto}% OFF</span>
        </div>
        <h2 class="slide-title">${produto.nome}</h2>
        <p class="slide-desc">${descricao}</p>
        <div class="slide-prices">
          <span class="slide-price-now">${formatarPreco(produto.precoNovo)}</span>
          <span class="slide-price-old">${formatarPreco(produto.precoAntigo)}</span>
        </div>
        <div class="slide-actions">
          <button type="button" class="slide-btn-primary" onclick="buyNow(${produto.id})">Comprar agora</button>
          <button type="button" class="slide-btn-secondary" onclick="addToCart(${produto.id})">Adicionar ao carrinho</button>
        </div>
      </div>
      <div class="slide-media">
        <img src="${produto.img}" alt="${produto.nome}">
      </div>
    `;
    return slide;
  };

  const stopAutoPlay = () => {
    if (sliderState.intervalo) {
      clearInterval(sliderState.intervalo);
      sliderState.intervalo = null;
    }
  };

  const setSlidePosition = (index, withTransition = true) => {
    if (!slides) return;
    slides.classList.toggle('no-transition', !withTransition);
    slides.style.transform = `translateX(-${index * 100}%)`;
  };

  const atualizarDots = () => {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.dot');
    let dotIndex = sliderState.hasLoop ? sliderState.slideAtual - 1 : sliderState.slideAtual;
    if (sliderState.hasLoop) {
      if (sliderState.slideAtual === 0) dotIndex = sliderState.totalSlides - 1;
      if (sliderState.slideAtual === sliderState.totalComClone - 1) dotIndex = 0;
    }
    dots.forEach((dot, i) => {
      const ativo = i === dotIndex;
      dot.classList.toggle('active', ativo);
      dot.setAttribute('aria-selected', String(ativo));
    });
  };

  const iniciarAutoPlay = () => {
    stopAutoPlay();
    if (!sliderState.hasLoop) return;
    sliderState.intervalo = setInterval(() => window.moverSlide(1), 4500);
  };

  const reiniciarAutoPlay = () => {
    stopAutoPlay();
    iniciarAutoPlay();
  };

  window.moverSlide = (direcao) => {
    if (!slides || !sliderState.hasLoop || sliderState.isTransitioning) return;
    sliderState.isTransitioning = true;
    sliderState.slideAtual += direcao;
    setSlidePosition(sliderState.slideAtual, true);
    atualizarDots();
    reiniciarAutoPlay();
  };

  const irParaSlide = (index) => {
    if (!slides || !sliderState.hasLoop || sliderState.isTransitioning) return;
    sliderState.isTransitioning = true;
    sliderState.slideAtual = index;
    setSlidePosition(sliderState.slideAtual, true);
    atualizarDots();
    reiniciarAutoPlay();
  };

  const renderSlider = (categoria = 'tudo') => {
    if (!slides || !dotsContainer || !carousel) return;
    stopAutoPlay();

    const itens = getProdutosDoSlider(categoria);
    slides.innerHTML = '';
    dotsContainer.innerHTML = '';

    sliderState.totalSlides = itens.length;
    sliderState.isTransitioning = false;
    sliderState.hasLoop = itens.length > 1;

    if (itens.length === 0) {
      carousel.hidden = true;
      return;
    }
    carousel.hidden = false;

    const originais = itens.map(criarSlideElement);
    originais.forEach((el) => slides.appendChild(el));

    if (btnPrev) btnPrev.hidden = !sliderState.hasLoop;
    if (btnNext) btnNext.hidden = !sliderState.hasLoop;

    if (sliderState.hasLoop) {
      const firstClone = originais[0].cloneNode(true);
      const lastClone = originais[originais.length - 1].cloneNode(true);
      firstClone.setAttribute('aria-hidden', 'true');
      lastClone.setAttribute('aria-hidden', 'true');
      slides.appendChild(firstClone);
      slides.insertBefore(lastClone, originais[0]);
      sliderState.totalComClone = slides.children.length;
      sliderState.slideAtual = 1;

      itens.forEach((produto, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ver anúncio ${i + 1}: ${produto.nome}`);
        dot.addEventListener('click', () => irParaSlide(i + 1));
        dotsContainer.appendChild(dot);
      });
    } else {
      sliderState.totalComClone = 1;
      sliderState.slideAtual = 0;
    }

    setSlidePosition(sliderState.slideAtual, false);
    atualizarDots();
    iniciarAutoPlay();
  };

  if (slides && carousel) {
    slides.addEventListener('transitionend', (e) => {
      if (e.target !== slides) return;
      if (sliderState.hasLoop) {
        if (sliderState.slideAtual === sliderState.totalComClone - 1) {
          sliderState.slideAtual = 1;
          setSlidePosition(sliderState.slideAtual, false);
        }
        if (sliderState.slideAtual === 0) {
          sliderState.slideAtual = sliderState.totalSlides;
          setSlidePosition(sliderState.slideAtual, false);
        }
      }
      sliderState.isTransitioning = false;
    });

    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', iniciarAutoPlay);
    carousel.addEventListener('focusin', stopAutoPlay);
    carousel.addEventListener('focusout', (e) => {
      if (!carousel.contains(e.relatedTarget)) iniciarAutoPlay();
    });

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        window.moverSlide(diff < 0 ? 1 : -1);
      }
    }, { passive: true });

    renderSlider('tudo');
  }

  /* ================= 4. GRADE DE PRODUTOS & DESCOBERTAS ================= */
  const productGrid = document.getElementById('productGrid');
  const sectionTitle = document.getElementById('sectionTitle');
  const categoryLinks = document.querySelectorAll('.cat-container a[data-category]');
  const showcaseSection = document.getElementById('showcaseSection');
  const showcaseGrid = document.getElementById('showcaseGrid');

  if (productGrid) {
    let categoriaAtual = 'tudo';
    let termoBusca = '';
    let filtroEspecial = null; // null | 'recomendados' | 'ofertas'

    const normalizar = (texto) =>
      texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const getProdutosRecomendados = () => {
      const categoriasPreferidas = new Set();
      carrinho.forEach((entry) => {
        const p = produtos.find((prod) => prod.id === entry.id);
        if (p) categoriasPreferidas.add(p.categoria);
      });
      historicoIds.forEach((id) => {
        const p = produtos.find((prod) => prod.id === id);
        if (p) categoriasPreferidas.add(p.categoria);
      });

      const candidatos = produtos.slice().sort((a, b) => {
        const aPref = categoriasPreferidas.has(a.categoria) ? 1 : 0;
        const bPref = categoriasPreferidas.has(b.categoria) ? 1 : 0;
        if (bPref !== aPref) return bPref - aPref;
        return b.desconto - a.desconto;
      });

      if (categoriasPreferidas.size > 0) {
        return candidatos;
      }

      // Primeira visita: seleciona destaques variados de categorias diferentes
      const vistos = new Set();
      const variados = [];
      const resto = [];
      candidatos.forEach((p) => {
        if (!vistos.has(p.categoria)) {
          vistos.add(p.categoria);
          variados.push(p);
        } else {
          resto.push(p);
        }
      });
      return [...variados, ...resto];
    };

    const getOfertasDoDia = () =>
      produtos
        .slice()
        .sort((a, b) => b.desconto - a.desconto || a.precoNovo - b.precoNovo);

    const criarQuickCardHTML = ({ label, icon, produto, actionId, actionLabel, isMuted = false }) => {
      const arrowIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6l6 6-6 6"/></svg>`;
      if (!produto) {
        return `
          <article class="quick-card quick-card-empty">
            <div class="quick-card-media quick-card-placeholder" aria-hidden="true">
              ${icon}
            </div>
            <div class="quick-card-info">
              <span class="quick-card-label">${icon} ${label}</span>
              <h3 class="quick-card-name">Nenhum item visto ainda</h3>
              <p class="quick-card-hint">Clique num produto para retomar depois.</p>
              <button type="button" class="quick-card-action" id="${actionId}">
                ${actionLabel} ${arrowIcon}
              </button>
            </div>
          </article>
        `;
      }

      return `
        <article class="quick-card" role="button" tabindex="0" data-qv-id="${produto.id}" aria-label="${label}: ${produto.nome}">
          <div class="quick-card-media">
            <img src="${produto.img}" alt="${produto.nome}" loading="lazy">
            <span class="discount-badge mini-badge">-${produto.desconto}%</span>
          </div>
          <div class="quick-card-info">
            <span class="quick-card-label">${icon} ${label}</span>
            <h3 class="quick-card-name">${produto.nome}</h3>
            <div class="quick-card-prices">
              <span class="mini-price-now">${formatarPreco(produto.precoNovo)}</span>
              <span class="mini-price-old">${formatarPreco(produto.precoAntigo)}</span>
            </div>
            <button type="button" class="quick-card-action${isMuted ? ' is-muted' : ''}" id="${actionId}">
              ${actionLabel}${isMuted ? '' : ` ${arrowIcon}`}
            </button>
          </div>
        </article>
      `;
    };

    const renderShowcase = () => {
      if (!showcaseGrid || !showcaseSection) return;
      showcaseSection.hidden = termoBusca.trim().length > 0;

      const recomendado = getProdutosRecomendados()[0];
      const oferta = getOfertasDoDia()[0];
      const ultimoVisto = historicoIds
        .map((id) => produtos.find((p) => p.id === id))
        .find(Boolean) || null;

      const starIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3z"/></svg>`;
      const tagIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor" stroke="none"/></svg>`;
      const clockIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke-width="1.8"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 7.5V12l3 2"/></svg>`;

      showcaseGrid.innerHTML = [
        criarQuickCardHTML({
          label: 'Recomendados',
          icon: starIcon,
          produto: recomendado,
          actionId: 'btnVerRecomendados',
          actionLabel: 'Ver todos'
        }),
        criarQuickCardHTML({
          label: 'Oferta do dia',
          icon: tagIcon,
          produto: oferta,
          actionId: 'btnVerOfertas',
          actionLabel: 'Ver ofertas'
        }),
        criarQuickCardHTML({
          label: 'Histórico',
          icon: clockIcon,
          produto: ultimoVisto,
          actionId: ultimoVisto ? 'btnLimparHistorico' : 'btnExplorarCatalogo',
          actionLabel: ultimoVisto ? 'Limpar' : 'Explorar',
          isMuted: Boolean(ultimoVisto)
        })
      ].join('');

      showcaseGrid.querySelectorAll('[data-qv-id]').forEach((el) => {
        const abrir = () => openQuickView(Number(el.dataset.qvId));
        el.addEventListener('click', (e) => {
          if (e.target.closest('.quick-card-action')) return;
          abrir();
        });
        el.addEventListener('keydown', (e) => {
          if (e.target.closest('.quick-card-action')) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            abrir();
          }
        });
      });

      const scrollToGrid = () => {
        sectionTitle?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      showcaseGrid.querySelector('#btnVerRecomendados')?.addEventListener('click', (e) => {
        e.stopPropagation();
        filtroEspecial = 'recomendados';
        setActiveCategory('tudo');
        renderProdutos('tudo', '');
        scrollToGrid();
      });

      showcaseGrid.querySelector('#btnVerOfertas')?.addEventListener('click', (e) => {
        e.stopPropagation();
        filtroEspecial = 'ofertas';
        setActiveCategory('tudo');
        renderProdutos('tudo', '');
        scrollToGrid();
      });

      showcaseGrid.querySelector('#btnLimparHistorico')?.addEventListener('click', (e) => {
        e.stopPropagation();
        limparHistorico();
      });

      showcaseGrid.querySelector('#btnExplorarCatalogo')?.addEventListener('click', (e) => {
        e.stopPropagation();
        scrollToGrid();
      });
    };

    onShowcaseUpdate = renderShowcase;

    const atualizarTituloSecao = (categoria) => {
      if (!sectionTitle) return;
      if (filtroEspecial === 'ofertas') {
        sectionTitle.textContent = 'Maiores Ofertas do Dia';
        return;
      }
      if (filtroEspecial === 'recomendados') {
        sectionTitle.textContent = 'Recomendados para Você';
        return;
      }
      sectionTitle.textContent = categoria === 'tudo'
        ? 'Produtos em Destaque'
        : (categoriaNomes[categoria] || 'Produtos');
    };

    const renderProdutos = (categoria = categoriaAtual, busca = termoBusca) => {
      categoriaAtual = categoria;
      termoBusca = busca;
      const query = normalizar(busca.trim());
      atualizarTituloSecao(categoria);
      renderShowcase();

      productGrid.innerHTML = '';
      let baseLista = produtos;
      if (filtroEspecial === 'ofertas') {
        baseLista = getOfertasDoDia().filter((p) => p.desconto >= 25);
      } else if (filtroEspecial === 'recomendados') {
        baseLista = getProdutosRecomendados();
      }

      const produtosFiltrados = baseLista.filter((produto) => {
        const matchCategoria = categoria === 'tudo' || produto.categoria === categoria;
        const matchBusca =
          !query ||
          normalizar(produto.nome).includes(query) ||
          normalizar(produto.categoria).includes(query);
        return matchCategoria && matchBusca;
      });

      if (produtosFiltrados.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'product-empty';
        empty.innerHTML = `
          <strong>Nenhum produto encontrado</strong>
          <span>Tente outro termo ou veja todas as categorias.</span>
          <button type="button" id="btnResetFilters">Limpar busca</button>
        `;
        empty.querySelector('#btnResetFilters')?.addEventListener('click', () => {
          if (searchInput) searchInput.value = '';
          if (btnSearchClear) btnSearchClear.hidden = true;
          filtroEspecial = null;
          setActiveCategory('tudo');
          renderSlider('tudo');
          renderProdutos('tudo', '');
        });
        productGrid.appendChild(empty);
        return;
      }

      produtosFiltrados.forEach((produto) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
          <div class="product-img" role="button" tabindex="0" aria-label="Ver detalhes de ${produto.nome}">
            <img src="${produto.img}" alt="${produto.nome}">
            <span class="discount-badge">-${produto.desconto}%</span>
          </div>
          <div class="product-info">
            <h3 class="product-name">${produto.nome}</h3>
            <span class="category-label">${categoriaNomes[produto.categoria] || produto.categoria}</span>
            <div class="product-prices">
              <span class="price-now">${formatarPreco(produto.precoNovo)}</span>
              <span class="price-old">${formatarPreco(produto.precoAntigo)}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-cart" onclick="addToCart(${produto.id})">Carrinho</button>
              <button class="btn btn-buy" onclick="buyNow(${produto.id})">Comprar</button>
            </div>
          </div>
        `;
        const imgEl = card.querySelector('.product-img');
        const nameEl = card.querySelector('.product-name');
        imgEl?.addEventListener('click', () => openQuickView(produto.id));
        imgEl?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openQuickView(produto.id);
          }
        });
        nameEl?.addEventListener('click', () => openQuickView(produto.id));
        productGrid.appendChild(card);
      });
    };

    const btnSidebarCats = document.getElementById('btnSidebarCats');
    const sidebarCatList = document.getElementById('sidebarCatList');
    const sidebarCategoryBtns = document.querySelectorAll('[data-sidebar-category]');

    btnSidebarCats?.addEventListener('click', () => {
      if (!sidebarCatList) return;
      const willOpen = sidebarCatList.hidden;
      sidebarCatList.hidden = !willOpen;
      btnSidebarCats.setAttribute('aria-expanded', String(willOpen));
    });

    const setActiveCategory = (categoria) => {
      categoryLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.category === categoria);
      });
      sidebarCategoryBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.sidebarCategory === categoria);
      });
    };

    const selecionarCategoria = (categoria, fecharSidebar = false) => {
      filtroEspecial = null;
      setActiveCategory(categoria);
      renderSlider(categoria);
      renderProdutos(categoria, termoBusca);
      if (fecharSidebar) {
        closeAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    categoryLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        selecionarCategoria(link.dataset.category, false);
      });
    });

    sidebarCategoryBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selecionarCategoria(btn.dataset.sidebarCategory, true);
      });
    });

    searchInput?.addEventListener('input', () => {
      const value = searchInput.value;
      if (btnSearchClear) btnSearchClear.hidden = value.length === 0;
      filtroEspecial = null;
      renderProdutos(categoriaAtual, value);
    });

    btnSearchClear?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      btnSearchClear.hidden = true;
      renderProdutos(categoriaAtual, '');
    });

    renderProdutos();
  }
});
