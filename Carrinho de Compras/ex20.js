const produtos = [
    {nome: 'Camiseta', preco: 49.90},
    {nome: 'Calça', preco: 89.90},
    {nome: 'Tenis', preco: 199.90},
    {nome: 'Boné', preco: 29.90},
];

let carrinho = []   

const dprodutos = document.getElementById('produtos')
const dcarrinho = document.getElementById('carrinho')
const ptotal = document.getElementById('total')

function renderProdutos() {
    dprodutos.innerHTML = ''
    produtos.forEach(produto => {
        const div = document.createElement('div')
        div.innerHTML = `
        <span>${produto.nome} - R$ ${produto.preco}</span>
            <button class="adicionar">Adicionar</button>
            `;
            dprodutos.appendChild(div)

            const btn = div.querySelector('button')
            btn.addEventListener('click', () => {
                carrinho.push(produto)
                renderCarrinho()

        });
        }); 
    }

renderProdutos()    

function renderCarrinho() {
    dcarrinho.innerHTML = '';
    carrinho.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
        <span>${item.nome} - R$${item.preco}</span>
        <button class="remover">Remover</button>
        
        `;
        dcarrinho.appendChild(div);

        div.querySelector('button').addEventListener('click', () => {
            carrinho.splice(index, 1);
            renderCarrinho();
        })
    });
    const total = carrinho.reduce((acc, item) => acc + item.preco, 0);
    ptotal.textContent = `Total: R$ ${total.toFixed(2)}`;

}