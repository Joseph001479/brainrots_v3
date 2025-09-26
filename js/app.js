// CONFIGURAÇÕES
let produtosPorVez = 8; // Carrega 8 produtos cada vez
let produtosVisiveis = produtosPorVez;
let produtosFiltrados = [...todosProdutos];
let carregando = false;

// FUNÇÃO PARA RENDERIZAR PRODUTOS
function renderizarProdutos() {
    const grid = document.getElementById('produtos-grid');
    const produtosParaMostrar = produtosFiltrados.slice(0, produtosVisiveis);
    
    grid.innerHTML = produtosParaMostrar.map(produto => {
        // calcula desconto dinamicamente
        const desconto = Math.round(((produto.precoOriginal - produto.precoAtual) / produto.precoOriginal) * 100);

        return `
        <article class="card">
            <div class="delivery-badge">ENTREGA IN-GAME</div>
            <div class="card-media">
                <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.src='img/placeholder.png'">
            </div>
            <div class="card-body">
                <div class="product-title">${produto.nome}</div>
                <div class="price-row">
                    <div>
                        <div class="old-price">R$ ${produto.precoOriginal.toFixed(2)}</div>
                        <div class="current-price">R$ ${produto.precoAtual.toFixed(2)}</div>
                    </div>
                    <div class="discount">↘ ${desconto}%</div>
                </div>
              <a 
   href="detalhes.html?id=${produto.id}&nome=${encodeURIComponent(produto.nome)}&imagem=${encodeURIComponent(produto.imagem)}&preco=${produto.precoAtual}&precoOriginal=${produto.precoOriginal}" 
   class="buy-button" 
   aria-label="Comprar ${produto.nome}">
   COMPRAR AGORA
</a>


            </div>
        </article>
        `;
    }).join('');

    // Esconder indicador de carregamento
    document.getElementById('carregando').style.display = 'none';
    carregando = false;
}

// FUNÇÃO PARA CARREGAR MAIS PRODUTOS AUTOMATICAMENTE
function carregarMaisProdutos() {
    if (carregando || produtosVisiveis >= produtosFiltrados.length) return;
    
    carregando = true;
    document.getElementById('carregando').style.display = 'block';
    
    // Simula um delay de carregamento (opcional)
    setTimeout(() => {
        produtosVisiveis += produtosPorVez;
        renderizarProdutos();
    }, 500);
}

// DETECTAR QUANDO O USUÁRIO CHEGA NO FINAL DA PÁGINA
function verificarScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const distanciaDoFim = scrollHeight - scrollTop - clientHeight;
    
    // Se estiver a 100 pixels do final, carrega mais produtos
    if (distanciaDoFim < 100 && !carregando) {
        carregarMaisProdutos();
    }
}

// BUSCA EM TEMPO REAL
document.getElementById('search-input').addEventListener('input', function(e) {
    const termo = e.target.value.toLowerCase();
    produtosFiltrados = todosProdutos.filter(p => 
        p.nome.toLowerCase().includes(termo)
    );
    produtosVisiveis = produtosPorVez; // Reset para quantidade inicial
    renderizarProdutos();
});

// INICIALIZAR
document.addEventListener('DOMContentLoaded', function() {
    renderizarProdutos();
    
    // Observar o scroll da página
    window.addEventListener('scroll', verificarScroll);
});
