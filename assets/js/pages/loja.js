// =========================
//   VALIDAÇÃO DE SESSÃO
// =========================
let token = sessionStorage.getItem('token')
let nome = sessionStorage.getItem('nome')
let tipo = sessionStorage.getItem('tipo')

// Se não tiver token, redireciona para login
if (!token) {
    location.href = '../index.html'
}

// Se não for cliente, volta para admin
if (tipo !== 'CLIENTE') {
    location.href = './home.html'
}

// =========================
//   UI
// =========================
let nomeUsuario = document.getElementById('nomeUsuario');
let btnLogout = document.getElementById('btnLogout');

if (nomeUsuario && nome) {
    nomeUsuario.textContent = nome
}

// Logout
btnLogout.addEventListener("click", (e) => {
    e.preventDefault()
    sessionStorage.clear()
    localStorage.clear()
    location.href = '../index.html'
})

// =========================
//   PRODUTOS TEMPORÁRIOS
// =========================
let produtos = [
    { id: 1, nome: "Terno corte italiano", preco: 1222.22, img: "../assets/img/terno_01.jpg" },
    { id: 2, nome: "Terno italiano fit", preco: 1099.99, img: "../assets/img/terno_02.jpg" },
    { id: 3, nome: "Terno inglês", preco: 1188.88, img: "../assets/img/terno_03.jpg" },
    { id: 4, nome: "Terno inglês fit", preco: 1177.77, img: "../assets/img/terno_04.jpg" }
]

// =========================
//   RENDERIZAÇÃO DOS CARDS
// =========================
let lista = document.getElementById('listaProdutos');

produtos.forEach(prod => {
    lista.innerHTML += `
        <article class="produto">
            <figure>
                <img src="${prod.img}">
                <figcaption>${prod.nome}</figcaption>
            </figure>
            <div class="controle-produto">
                <input type="number" min="1" value="1" id="qtd-${prod.id}">
                <button onclick="add(${prod.id})">Adicionar</button>
            </div>
        </article>
    `
})

// =========================
//   ADICIONAR AO CARRINHO
// =========================
function add(id) {

    let qtd = parseInt(document.getElementById(`qtd-${id}`).value)

    let produto = produtos.find(p => p.id === id)

    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || []

    // Adiciona item
    carrinho.push({
        id: produto.id,
        nome: produto.nome,
        qtd: qtd,
        preco: produto.preco
    })

    localStorage.setItem('carrinho', JSON.stringify(carrinho))

    alert("Produto adicionado ao carrinho!")
}
