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
        imagem: "https://images.unsplash.com/photo-1570824105115-9c6b5b3b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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
        imagem: "https://images.unsplash.com/photo-1598875706250-21faaf8045c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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
        imagem: "https://images.unsplash.com/photo-1591946653358-5a2c4c485639?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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
        imagem: "https://images.unsplash.com/photo-1596273315327-1f64d7b2b2a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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