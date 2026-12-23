// Catálogo fictício de estudo — sem vendas reais.
const produtos = [
  { id: 1, nome: 'Camiseta básica (fictícia)', preco: 49.9, img: 'Roupa.jpg', alt: 'Foto ilustrativa de roupa do catálogo fictício' },
  { id: 2, nome: 'Calça jeans (fictícia)', preco: 129.9, img: 'Roupa.jpg', alt: 'Foto ilustrativa de roupa do catálogo fictício' },
  { id: 3, nome: 'Vestido estampado (fictício)', preco: 99.9, img: 'Roupa.jpg', alt: 'Foto ilustrativa de roupa do catálogo fictício' },
  { id: 4, nome: 'Jaqueta leve (fictícia)', preco: 179.9, img: 'Roupa.jpg', alt: 'Foto ilustrativa de roupa do catálogo fictício' },
];

const carrinho = new Map();
const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function renderCatalogo() {
  const catalogo = document.getElementById('catalogo');
  catalogo.innerHTML = '';
  produtos.forEach((produto) => {
    const card = document.createElement('article');
    card.className = 'produto';
    card.innerHTML = `
      <img src="${produto.img}" alt="${produto.alt}">
      <h3>${produto.nome}</h3>
      <p class="preco">${formato.format(produto.preco)}</p>
      <button type="button" data-add="${produto.id}" aria-label="Adicionar ${produto.nome} ao carrinho">Adicionar ao carrinho</button>`;
    catalogo.appendChild(card);
  });
}

function renderCarrinho() {
  const lista = document.getElementById('cart-items');
  const vazio = document.getElementById('cart-empty');
  lista.innerHTML = '';
  let total = 0;
  let quantidade = 0;
  carrinho.forEach((qtd, id) => {
    const produto = produtos.find((p) => p.id === id);
    total += produto.preco * qtd;
    quantidade += qtd;
    const item = document.createElement('li');
    item.innerHTML = `${produto.nome} — ${qtd} × ${formato.format(produto.preco)} `;
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.textContent = 'Remover';
    remover.dataset.remove = String(id);
    remover.setAttribute('aria-label', `Remover ${produto.nome} do carrinho`);
    item.appendChild(remover);
    lista.appendChild(item);
  });
  vazio.hidden = quantidade > 0;
  document.getElementById('cart-count').textContent = String(quantidade);
  document.getElementById('cart-total').textContent = formato.format(total);
}

// Um único listener delegado: corrige o clique duplicado da versão anterior.
document.addEventListener('click', (event) => {
  const adicionar = event.target.closest('[data-add]');
  if (adicionar) {
    const id = Number(adicionar.dataset.add);
    carrinho.set(id, (carrinho.get(id) || 0) + 1);
    renderCarrinho();
    return;
  }
  const remover = event.target.closest('[data-remove]');
  if (remover) {
    const id = Number(remover.dataset.remove);
    const qtd = (carrinho.get(id) || 0) - 1;
    if (qtd > 0) carrinho.set(id, qtd); else carrinho.delete(id);
    renderCarrinho();
  }
});

renderCatalogo();
renderCarrinho();
