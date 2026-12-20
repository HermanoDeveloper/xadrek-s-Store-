document.addEventListener('DOMContentLoaded', () => {

  /* ================= 1. SIDEBAR + NOTIFICAÇÕES ================= */
  const sidebar = document.getElementById('sidebar');
  const notifbar = document.getElementById('notifbar');
  const overlay = document.getElementById('overlay');
  const btnSidebar = document.getElementById('btnSidebar');
  const btnNotif = document.getElementById('btnNotif');
  const btnSidebarClose = document.getElementById('btnSidebarClose');
  const btnNotifClose = document.getElementById('btnNotifClose');

  const closeAll = () => {
    sidebar?.classList.remove('open');
    notifbar?.classList.remove('open');
    overlay?.classList.remove('show');
  };

  const toggleSidebar = () => {
    sidebar?.classList.toggle('open');
    overlay?.classList.toggle('show');
    notifbar?.classList.remove('open');
  };

  const toggleNotif = () => {
    notifbar?.classList.toggle('open');
    overlay?.classList.toggle('show');
    sidebar?.classList.remove('open');
  };

  btnSidebar?.addEventListener('click', toggleSidebar);
  btnNotif?.addEventListener('click', toggleNotif);
  btnSidebarClose?.addEventListener('click', closeAll);
  btnNotifClose?.addEventListener('click', closeAll);
  overlay?.addEventListener('click', closeAll);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  /* ================= 2. CAROUSEL / SLIDE INFINITO V2 ================= */
  const slides = document.getElementById('slides');
  const dotsContainer = document.getElementById('dots');
  const carousel = document.querySelector('.carousel');

  if (slides && dotsContainer && carousel) {
    const slidesOriginais = Array.from(slides.children);
    const totalSlides = slidesOriginais.length;
    let slideAtual = 1;
    let intervalo;
    let isTransitioning = false;

    const firstClone = slidesOriginais[0].cloneNode(true);
    const lastClone = slidesOriginais[totalSlides - 1].cloneNode(true);
    slides.appendChild(firstClone);
    slides.insertBefore(lastClone, slidesOriginais[0]);
    const totalComClone = slides.children.length;

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      dot.addEventListener('click', () => irParaSlide(i + 1));
      dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    const setPosition = (index, withTransition = true) => {
      if (withTransition) {
        slides.classList.remove('no-transition');
      } else {
        slides.classList.add('no-transition');
      }
      slides.style.transform = `translateX(-${index * 100}%)`;
    };

    const atualizarDots = () => {
      let dotIndex = slideAtual - 1;
      if (slideAtual === 0) dotIndex = totalSlides - 1;
      if (slideAtual === totalComClone - 1) dotIndex = 0;
      dots.forEach((d, i) => d.classList.toggle('active', i === dotIndex));
    };

    const reiniciarAutoPlay = () => {
      clearInterval(intervalo);
      iniciarAutoPlay();
    };

    window.moverSlide = (direcao) => {
      if (isTransitioning) return;
      isTransitioning = true;
      slideAtual += direcao;
      setPosition(slideAtual, true);
      atualizarDots();
      reiniciarAutoPlay();
    };

    const irParaSlide = (index) => {
      if (isTransitioning) return;
      isTransitioning = true;
      slideAtual = index;
      setPosition(slideAtual, true);
      atualizarDots();
      reiniciarAutoPlay();
    };

    slides.addEventListener('transitionend', () => {
      if (slideAtual === totalComClone - 1) {
        slideAtual = 1;
        setPosition(slideAtual, false);
      }
      if (slideAtual === 0) {
        slideAtual = totalSlides;
        setPosition(slideAtual, false);
      }
      setTimeout(() => { isTransitioning = false; }, 50);
    });

    const iniciarAutoPlay = () => {
      intervalo = setInterval(() => moverSlide(1), 5000);
    };

    carousel.addEventListener('mouseenter', () => clearInterval(intervalo));
    carousel.addEventListener('mouseleave', iniciarAutoPlay);

    setPosition(slideAtual, false);
    atualizarDots();
    iniciarAutoPlay();
  }

  /* ================= GRADE DE PRODUTOS ================= */
  const productGrid = document.getElementById('productGrid');
  const categoryLinks = document.querySelectorAll('.cat-container a[data-category]');

  if (productGrid) {
    const criarProduto = (id, nome, categoria, img) => {
      const desconto = 10 + ((id - 1) % 6) * 5;
      const precoAntigo = 1200 + (id - 1) * 150;
      const precoNovo = Math.round(precoAntigo * (1 - desconto / 100));
      return { id, nome, categoria, img, precoAntigo, precoNovo, desconto };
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

    const renderProdutos = (categoria = 'tudo') => {
      productGrid.innerHTML = '';
      const produtosFiltrados = categoria === 'tudo'
        ? produtos
        : produtos.filter((produto) => produto.categoria === categoria);

      produtosFiltrados.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
          <div class="product-img">
            <img src="${produto.img}" alt="${produto.nome}">
            <span class="discount-badge">-${produto.desconto}%</span>
          </div>
          <div class="product-info">
            <h3 class="product-name">${produto.nome}</h3>
            <span class="category-label">${produto.categoria.replace(/^(.)/, s => s.toUpperCase())}</span>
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
        productGrid.appendChild(card);
      });
    };

    const setActiveCategory = (categoria) => {
      categoryLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.category === categoria);
      });
    };

    categoryLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const categoria = link.dataset.category;
        renderProdutos(categoria);
        setActiveCategory(categoria);
      });
    });

    renderProdutos();

    window.addToCart = (id) => {
      alert(`Produto ${id} adicionado ao carrinho!`);
    };

    window.buyNow = (id) => {
      alert(`Comprando produto ${id} agora!`);
    };
  }
});
