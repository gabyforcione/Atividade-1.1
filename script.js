// Dados dos produtos
const produtos = [
    {
        id: 1,
        nome: "Ração Premium para Cães Adultos",
        descricao: "Ração super premium para cães adultos de todas as raças. Rica em nutrientes e vitaminas essenciais.",
        preco: 189.90,
        categoria: "racao",
        imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 15,
        avaliacao: 4.8,
        destaque: true
    },
    {
        id: 2,
        nome: "Ração para Gatos Castrados",
        descricao: "Fórmula especial para gatos castrados, ajuda a controlar o peso e prevenir problemas urinários.",
        preco: 159.90,
        categoria: "racao",
        imagem: "data:image/jpeg;base64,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",
        estoque: 12,
        avaliacao: 4.7,
        destaque: true
    },
    {
        id: 3,
        nome: "Brinquedo Interativo para Cães",
        descricao: "Brinquedo que estimula a inteligência canina, perfeito para distrair seu pet por horas.",
        preco: 45.90,
        categoria: "brinquedo",
        imagem: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 25,
        avaliacao: 4.5,
        destaque: false
    },
    {
        id: 4,
        nome: "Arranhador para Gatos",
        descricao: "Arranhador vertical com múltiplas alturas e plataformas. Feito com sisal durável.",
        preco: 129.90,
        categoria: "brinquedo",
        imagem: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 8,
        avaliacao: 4.9,
        destaque: true
    },
    {
        id: 5,
        nome: "Shampoo Hipoalergênico",
        descricao: "Shampoo suave para pets com pele sensível. Limpa profundamente sem irritar.",
        preco: 32.90,
        categoria: "higiene",
        imagem: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 30,
        avaliacao: 4.6,
        destaque: false
    },
    {
        id: 6,
        nome: "Coleira Antipulgas",
        descricao: "Coleira que protege contra pulgas e carrapatos por até 8 meses. À prova d'água.",
        preco: 79.90,
        categoria: "higiene",
        imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 18,
        avaliacao: 4.4,
        destaque: false
    },
    {
        id: 7,
        nome: "Cama Ortopédica para Cães",
        descricao: "Cama com espuma viscoelástica que alivia pressão nas articulações. Ideal para cães idosos.",
        preco: 229.90,
        categoria: "acessorio",
        imagem: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 6,
        avaliacao: 4.9,
        destaque: true
    },
    {
        id: 8,
        nome: "Comedouro Automático",
        descricao: "Comedouro automático com timer digital. Controla porções e horários das refeições.",
        preco: 199.90,
        categoria: "acessorio",
        imagem: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 10,
        avaliacao: 4.7,
        destaque: true
    },
    {
        id: 9,
        nome: "Ração para Filhotes",
        descricao: "Ração especial para filhotes, com nutrientes essenciais para crescimento saudável.",
        preco: 139.90,
        categoria: "racao",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnZqyI5o2CjqGibfADbCT-U1pIYwxm3mFW7g&s",
        estoque: 20,
        avaliacao: 4.8,
        destaque: false
    },
    {
        id: 10,
        nome: "Bola com Corda",
        descricao: "Bola de borracha resistente com corda integrada. Perfeita para brincadeiras de puxar.",
        preco: 28.90,
        categoria: "brinquedo",
        imagem: "https://m.media-amazon.com/images/I/81aPVeYzxoL._AC_UF1000,1000_QL80_.jpg",
        estoque: 35,
        avaliacao: 4.3,
        destaque: false
    },
    {
        id: 11,
        nome: "Kit Higiene Dental",
        descricao: "Kit completo para higiene dental do seu pet, incluindo escova e pasta dental especial.",
        preco: 54.90,
        categoria: "higiene",
        imagem: "https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        estoque: 22,
        avaliacao: 4.5,
        destaque: false
    },
    {
        id: 12,
        nome: "Mochila Transportadora",
        descricao: "Mochila transportadora com ventilação e visão panorâmica. Confortável para você e seu pet.",
        preco: 179.90,
        categoria: "acessorio",
        imagem: "data:image/jpeg;base64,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",
        estoque: 7,
        avaliacao: 4.8,
        destaque: true
    }
];

// Carrinho de compras
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Elementos DOM
const produtosGrid = document.getElementById('produtosGrid');
const carrinhoIcon = document.getElementById('carrinhoIcon');
const carrinhoOverlay = document.getElementById('carrinhoOverlay');
const fecharCarrinho = document.getElementById('fecharCarrinho');
const carrinhoItems = document.getElementById('carrinhoItems');
const carrinhoVazio = document.getElementById('carrinhoVazio');
const carrinhoResumo = document.getElementById('carrinhoResumo');
const carrinhoCount = document.getElementById('carrinhoCount');
const subtotalElement = document.getElementById('subtotal');
const freteElement = document.getElementById('frete');
const totalElement = document.getElementById('total');
const finalizarCompra = document.getElementById('finalizarCompra');
const filtroBtns = document.querySelectorAll('.filtro-btn');
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');
const modalOverlay = document.getElementById('modalOverlay');
const fecharModal = document.getElementById('fecharModal');
const modalContent = document.getElementById('modalContent');
const notificacao = document.getElementById('notificacao');
const formContato = document.getElementById('formContato');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    renderizarProdutos('todos');
    atualizarCarrinho();
    configurarEventListeners();
});

// Configurar event listeners
function configurarEventListeners() {
    // Filtros de produtos
    filtroBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const categoria = this.getAttribute('data-categoria');
            
            // Atualizar botão ativo
            filtroBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Renderizar produtos da categoria
            renderizarProdutos(categoria);
        });
    });

    // Carrinho
    carrinhoIcon.addEventListener('click', abrirCarrinho);
    fecharCarrinho.addEventListener('click', fecharCarrinhoHandler);
    
    // Finalizar compra
    finalizarCompra.addEventListener('click', finalizarCompraHandler);
    
    // Menu responsivo
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
    });
    
    // Fechar modal
    fecharModal.addEventListener('click', fecharModalHandler);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            fecharModalHandler();
        }
    });
    
    // Fechar carrinho ao clicar fora
    carrinhoOverlay.addEventListener('click', function(e) {
        if (e.target === carrinhoOverlay) {
            fecharCarrinhoHandler();
        }
    });
    
    // Formulário de contato
    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault();
            mostrarNotificacao('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'sucesso');
            this.reset();
        });
    }
    
    // Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            mostrarNotificacao('Inscrição realizada com sucesso! Obrigado.', 'sucesso');
            this.reset();
        });
    }
    
    // Navegação suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Fechar menu mobile se aberto
                nav.classList.remove('active');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Renderizar produtos na grid
function renderizarProdutos(categoria) {
    produtosGrid.innerHTML = '';
    
    // Filtrar produtos por categoria
    const produtosFiltrados = categoria === 'todos' 
        ? produtos 
        : produtos.filter(produto => produto.categoria === categoria);
    
    // Verificar se há produtos
    if (produtosFiltrados.length === 0) {
        produtosGrid.innerHTML = '<p class="sem-produtos">Nenhum produto encontrado nesta categoria.</p>';
        return;
    }
    
    // Criar cards de produtos
    produtosFiltrados.forEach(produto => {
        const produtoCard = document.createElement('div');
        produtoCard.className = 'produto-card';
        produtoCard.setAttribute('data-id', produto.id);
        produtoCard.setAttribute('data-categoria', produto.categoria);
        
        // Formatar preço
        const precoFormatado = produto.preco.toFixed(2).replace('.', ',');
        
        // Determinar classe de destaque
        const destaqueClass = produto.destaque ? 'produto-destaque' : '';
        
        produtoCard.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="produto-img">
            <div class="produto-info">
                <span class="produto-categoria">${formatarCategoria(produto.categoria)}</span>
                <h3>${produto.nome}</h3>
                <p class="produto-descricao">${produto.descricao.substring(0, 80)}...</p>
                <div class="produto-avaliacao">
                    ${renderizarEstrelas(produto.avaliacao)}
                    <span>${produto.avaliacao}</span>
                </div>
                <div class="produto-preco">R$ ${precoFormatado}</div>
                <div class="produto-acoes">
                    <button class="btn btn-detalhes" data-id="${produto.id}">Detalhes</button>
                    <button class="btn btn-carrinho" data-id="${produto.id}">Adicionar</button>
                </div>
            </div>
        `;
        
        produtosGrid.appendChild(produtoCard);
    });
    
    // Adicionar eventos aos botões dos produtos
    document.querySelectorAll('.btn-detalhes').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            abrirModalProduto(id);
        });
    });
    
    document.querySelectorAll('.btn-carrinho').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            adicionarAoCarrinho(id);
        });
    });
}

// Formatar categoria para exibição
function formatarCategoria(categoria) {
    const categorias = {
        'racao': 'Ração',
        'brinquedo': 'Brinquedo',
        'higiene': 'Higiene',
        'acessorio': 'Acessório'
    };
    
    return categorias[categoria] || categoria;
}

// Renderizar estrelas de avaliação
function renderizarEstrelas(nota) {
    let estrelas = '';
    const notaArredondada = Math.round(nota * 2) / 2; // Arredonda para 0.5
    
    for (let i = 1; i <= 5; i++) {
        if (i <= notaArredondada) {
            estrelas += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 === notaArredondada) {
            estrelas += '<i class="fas fa-star-half-alt"></i>';
        } else {
            estrelas += '<i class="far fa-star"></i>';
        }
    }
    
    return estrelas;
}

// Abrir modal de detalhes do produto
function abrirModalProduto(id) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) return;
    
    // Formatar preço
    const precoFormatado = produto.preco.toFixed(2).replace('.', ',');
    
    // Gerar conteúdo do modal
    modalContent.innerHTML = `
        <div class="modal-produto">
            <div class="modal-imagem">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="modal-info">
                <h2>${produto.nome}</h2>
                <div class="modal-categoria">${formatarCategoria(produto.categoria)}</div>
                <div class="modal-avaliacao">
                    ${renderizarEstrelas(produto.avaliacao)}
                    <span>${produto.avaliacao} (${produto.estoque} em estoque)</span>
                </div>
                <p class="modal-descricao">${produto.descricao}</p>
                <div class="modal-preco">R$ ${precoFormatado}</div>
                <div class="modal-acoes">
                    <button class="btn btn-detalhes" id="adicionarModal" data-id="${produto.id}">
                        <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                    </button>
                </div>
                <div class="modal-caracteristicas">
                    <h4>Características:</h4>
                    <ul>
                        <li><i class="fas fa-check"></i> Produto de alta qualidade</li>
                        <li><i class="fas fa-check"></i> Seguro para seu pet</li>
                        <li><i class="fas fa-check"></i> Entrega rápida</li>
                        <li><i class="fas fa-check"></i> Garantia de satisfação</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Abrir modal
    modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Adicionar evento ao botão do modal
    document.getElementById('adicionarModal').addEventListener('click', function() {
        adicionarAoCarrinho(id);
        fecharModalHandler();
    });
}

// Fechar modal
function fecharModalHandler() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Adicionar produto ao carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) return;
    
    // Verificar se o produto já está no carrinho
    const itemIndex = carrinho.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        // Se já existe, aumentar a quantidade
        if (carrinho[itemIndex].quantidade < produto.estoque) {
            carrinho[itemIndex].quantidade++;
            mostrarNotificacao(`Quantidade de ${produto.nome} aumentada no carrinho!`, 'sucesso');
        } else {
            mostrarNotificacao(`Não há mais estoque disponível para ${produto.nome}!`, 'erro');
            return;
        }
    } else {
        // Se não existe, adicionar novo item
        if (produto.estoque > 0) {
            carrinho.push({
                id: produto.id,
                nome: produto.nome,
                preco: produto.preco,
                imagem: produto.imagem,
                quantidade: 1
            });
            mostrarNotificacao(`${produto.nome} adicionado ao carrinho!`, 'sucesso');
        } else {
            mostrarNotificacao(`${produto.nome} está fora de estoque!`, 'erro');
            return;
        }
    }
    
    // Atualizar carrinho e localStorage
    atualizarCarrinho();
    salvarCarrinho();
    
    // Se o carrinho estiver aberto, atualizar a visualização
    if (carrinhoOverlay.classList.contains('active')) {
        renderizarCarrinho();
    }
}

// Remover item do carrinho
function removerDoCarrinho(id) {
    const itemIndex = carrinho.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        const produtoNome = carrinho[itemIndex].nome;
        carrinho.splice(itemIndex, 1);
        
        mostrarNotificacao(`${produtoNome} removido do carrinho!`, 'info');
        
        // Atualizar carrinho e localStorage
        atualizarCarrinho();
        salvarCarrinho();
        renderizarCarrinho();
    }
}

// Atualizar quantidade de um item no carrinho
function atualizarQuantidade(id, novaQuantidade) {
    const itemIndex = carrinho.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        const produto = produtos.find(p => p.id === id);
        
        if (novaQuantidade < 1) {
            removerDoCarrinho(id);
            return;
        }
        
        if (novaQuantidade <= produto.estoque) {
            carrinho[itemIndex].quantidade = novaQuantidade;
            
            // Atualizar carrinho e localStorage
            atualizarCarrinho();
            salvarCarrinho();
            renderizarCarrinho();
        } else {
            mostrarNotificacao(`Quantidade máxima disponível: ${produto.estoque}`, 'erro');
        }
    }
}

// Atualizar contador do carrinho
function atualizarCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    carrinhoCount.textContent = totalItens;
}

// Renderizar itens do carrinho
function renderizarCarrinho() {
    carrinhoItems.innerHTML = '';
    
    if (carrinho.length === 0) {
        carrinhoVazio.style.display = 'block';
        carrinhoResumo.style.display = 'none';
        return;
    }
    
    carrinhoVazio.style.display = 'none';
    carrinhoResumo.style.display = 'block';
    
    let subtotal = 0;
    
    // Adicionar cada item ao carrinho
    carrinho.forEach(item => {
        const produto = produtos.find(p => p.id === item.id);
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        
        // Formatar preços
        const precoUnitario = item.preco.toFixed(2).replace('.', ',');
        const precoTotal = itemTotal.toFixed(2).replace('.', ',');
        
        const carrinhoItem = document.createElement('div');
        carrinhoItem.className = 'carrinho-item';
        carrinhoItem.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}" class="carrinho-item-img">
            <div class="carrinho-item-info">
                <h4>${item.nome}</h4>
                <p class="carrinho-item-preco">R$ ${precoUnitario} cada</p>
                <div class="carrinho-item-controles">
                    <button class="quantidade-btn diminuir" data-id="${item.id}">-</button>
                    <span class="quantidade">${item.quantidade}</span>
                    <button class="quantidade-btn aumentar" data-id="${item.id}">+</button>
                    <span class="remover-item" data-id="${item.id}">Remover</span>
                </div>
            </div>
            <div class="carrinho-item-total">
                R$ ${precoTotal}
            </div>
        `;
        
        carrinhoItems.appendChild(carrinhoItem);
    });
    
    // Calcular frete e total
    const frete = subtotal > 200 ? 0 : 15;
    const total = subtotal + frete;
    
    // Formatar valores para exibição
    const subtotalFormatado = subtotal.toFixed(2).replace('.', ',');
    const freteFormatado = frete.toFixed(2).replace('.', ',');
    const totalFormatado = total.toFixed(2).replace('.', ',');
    
    // Atualizar resumo
    subtotalElement.textContent = `R$ ${subtotalFormatado}`;
    freteElement.textContent = frete === 0 ? 'Grátis' : `R$ ${freteFormatado}`;
    totalElement.textContent = `R$ ${totalFormatado}`;
    
    // Adicionar eventos aos controles do carrinho
    document.querySelectorAll('.diminuir').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = carrinho.find(item => item.id === id);
            
            if (item) {
                atualizarQuantidade(id, item.quantidade - 1);
            }
        });
    });
    
    document.querySelectorAll('.aumentar').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = carrinho.find(item => item.id === id);
            
            if (item) {
                atualizarQuantidade(id, item.quantidade + 1);
            }
        });
    });
    
    document.querySelectorAll('.remover-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            removerDoCarrinho(id);
        });
    });
}

// Abrir carrinho
function abrirCarrinho() {
    carrinhoOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderizarCarrinho();
}

// Fechar carrinho
function fecharCarrinhoHandler() {
    carrinhoOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Finalizar compra
function finalizarCompraHandler() {
    if (carrinho.length === 0) {
        mostrarNotificacao('Seu carrinho está vazio!', 'erro');
        return;
    }
    
    // Simular processamento de compra
    mostrarNotificacao('Processando sua compra...', 'info');
    
    setTimeout(() => {
        // Limpar carrinho
        carrinho = [];
        atualizarCarrinho();
        salvarCarrinho();
        renderizarCarrinho();
        
        // Fechar carrinho
        fecharCarrinhoHandler();
        
        // Mostrar mensagem de sucesso
        mostrarNotificacao('Compra finalizada com sucesso! Obrigado por escolher a Petshop Elegance.', 'sucesso');
        
        // Simular redirecionamento para página de confirmação
        setTimeout(() => {
            alert('Compra finalizada com sucesso!\n\nEm um site real, você seria redirecionado para a página de confirmação de pedido.');
        }, 500);
    }, 1500);
}

// Salvar carrinho no localStorage
function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Mostrar notificação
function mostrarNotificacao(mensagem, tipo) {
    // Limpar notificação anterior
    notificacao.textContent = '';
    notificacao.className = 'notificacao';
    
    // Configurar notificação com base no tipo
    notificacao.textContent = mensagem;
    notificacao.classList.add(tipo);
    notificacao.classList.add('mostrar');
    
    // Esconder notificação após 3 segundos
    setTimeout(() => {
        notificacao.classList.remove('mostrar');
    }, 3000);
}

// Estilos adicionais para a notificação
const estiloNotificacao = document.createElement('style');
estiloNotificacao.textContent = `
    .notificacao {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 4px;
        color: white;
        font-weight: 600;
        z-index: 3000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 350px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .notificacao.mostrar {
        transform: translateX(0);
    }
    
    .notificacao.sucesso {
        background-color: #28a745;
    }
    
    .notificacao.erro {
        background-color: #dc3545;
    }
    
    .notificacao.info {
        background-color: #17a2b8;
    }
    
    /* Estilos para modal de produto */
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        padding: 20px;
    }
    
    .modal-container {
        background-color: white;
        border-radius: 8px;
        width: 100%;
        max-width: 900px;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    
    .fechar-modal {
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        font-size: 2rem;
        color: #666;
        cursor: pointer;
        z-index: 10;
        transition: color 0.3s;
    }
    
    .fechar-modal:hover {
        color: #333;
    }
    
    .modal-produto {
        display: flex;
        flex-direction: column;
        padding: 30px;
    }
    
    @media (min-width: 768px) {
        .modal-produto {
            flex-direction: row;
        }
    }
    
    .modal-imagem {
        flex: 1;
        margin-bottom: 20px;
    }
    
    @media (min-width: 768px) {
        .modal-imagem {
            margin-right: 30px;
            margin-bottom: 0;
        }
    }
    
    .modal-imagem img {
        width: 100%;
        border-radius: 8px;
        object-fit: cover;
        max-height: 400px;
    }
    
    .modal-info {
        flex: 1;
    }
    
    .modal-info h2 {
        margin-bottom: 10px;
        color: #166088;
    }
    
    .modal-categoria {
        display: inline-block;
        background-color: #f8f9fa;
        color: #666;
        font-size: 0.9rem;
        padding: 5px 12px;
        border-radius: 30px;
        margin-bottom: 15px;
    }
    
    .modal-avaliacao {
        display: flex;
        align-items: center;
        margin-bottom: 20px;
    }
    
    .modal-avaliacao .fa-star {
        color: #ffc107;
        margin-right: 3px;
    }
    
    .modal-avaliacao span {
        margin-left: 10px;
        color: #666;
    }
    
    .modal-descricao {
        margin-bottom: 20px;
        line-height: 1.6;
    }
    
    .modal-preco {
        font-size: 2rem;
        font-weight: 700;
        color: #4a6fa5;
        margin-bottom: 25px;
    }
    
    .modal-acoes {
        margin-bottom: 25px;
    }
    
    .modal-acoes .btn {
        width: 100%;
        padding: 15px;
        font-size: 1.1rem;
    }
    
    .modal-caracteristicas h4 {
        margin-bottom: 10px;
        color: #333;
    }
    
    .modal-caracteristicas ul {
        list-style: none;
    }
    
    .modal-caracteristicas li {
        margin-bottom: 8px;
        display: flex;
        align-items: center;
    }
    
    .modal-caracteristicas .fa-check {
        color: #28a745;
        margin-right: 10px;
    }
    
    /* Estilos para produtos em destaque */
    .produto-destaque {
        border: 2px solid #ff7e5f;
    }
    
    .produto-avaliacao {
        display: flex;
        align-items: center;
        margin-bottom: 10px;
    }
    
    .produto-avaliacao .fa-star {
        color: #ffc107;
        font-size: 0.9rem;
        margin-right: 2px;
    }
    
    .produto-avaliacao span {
        margin-left: 8px;
        font-size: 0.9rem;
        color: #666;
    }
    
    /* Menu responsivo */
    @media (max-width: 992px) {
        nav ul {
            position: fixed;
            top: 80px;
            left: 0;
            width: 100%;
            background-color: white;
            flex-direction: column;
            align-items: center;
            padding: 20px 0;
            box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
        }
        
        nav ul.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        nav ul li {
            margin: 15px 0;
        }
        
        .menu-toggle {
            display: block;
        }
        
        .hero .container {
            flex-direction: column;
        }
        
        .hero-content {
            padding-right: 0;
            margin-bottom: 40px;
            text-align: center;
        }
        
        .hero-content h2 {
            font-size: 2.5rem;
        }
        
        .sobre .container {
            flex-direction: column;
        }
        
        .sobre-content {
            padding-right: 0;
            margin-bottom: 40px;
        }
        
        .contato .container {
            flex-direction: column;
        }
        
        .contato-info {
            padding-right: 0;
            margin-bottom: 40px;
        }
        
        .avaliacoes-slider {
            grid-template-columns: 1fr;
        }
    }
    
    @media (max-width: 768px) {
        .section-title {
            font-size: 2rem;
        }
        
        .hero-content h2 {
            font-size: 2rem;
        }
        
        .produtos-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        }
        
        .servicos-grid {
            grid-template-columns: 1fr;
        }
        
        .carrinho-container {
            max-width: 100%;
        }
        
        .modal-produto {
            padding: 20px;
        }
    }
    
    @media (max-width: 480px) {
        .produtos-grid {
            grid-template-columns: 1fr;
        }
        
        .hero-content h2 {
            font-size: 1.8rem;
        }
        
        .section-title {
            font-size: 1.8rem;
        }
        
        .filtros {
            justify-content: flex-start;
            overflow-x: auto;
            white-space: nowrap;
            padding-bottom: 10px;
        }
        
        .filtro-btn {
            margin: 0 5px 5px 0;
        }
    }
`;

document.head.appendChild(estiloNotificacao);