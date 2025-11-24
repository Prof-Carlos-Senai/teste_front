let btnCadastro = document.getElementById('btnCadastrar')
let res = document.getElementById('res')

btnCadastro.addEventListener('click', function (e) {

    e.preventDefault()

    let nome = document.getElementById('nome').value
    let email = document.getElementById('email').value
    let senha = document.getElementById('senha').value
    let telefone = document.getElementById('telefone').value
    let cpf = document.getElementById('cpf').value
    let identidade = document.getElementById('identidade').value

    // validação básica
    if (!nome || !email || !senha || !telefone || !cpf) {
        res.innerHTML = `Preencha todos os campos obrigatórios!`
        res.style.color = 'red'
        res.style.fontSize = '1.5rem'
        res.style.textAlign = 'center'
        res.style.marginTop = '1rem'
        res.style.fontSize = '1.1rem'
        return
    }

    let valores = {
        nome: nome,
        email: email,
        telefone: telefone,
        cpf: cpf,
        identidade: identidade,
        senha: senha
    }

    fetch("https://ecom6tab-production.up.railway.app/usuario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valores)
    })
        .then(resp => resp.json())
        .then(dados => {

            console.log(dados)

            // mensagem de sucesso
            res.innerHTML = `<br>`
            res.innerHTML += `<hr>`
            res.innerHTML += `<br>`
            res.innerHTML += dados.mensage || 'Usuário cadastrado com sucesso!'
            res.style.color = '#fff'
            res.style.textAlign = 'center'
            res.style.fontSize = '1.2rem'
            res.style.fontWeight = 'bold'

            // redirecionar após 1.5s
            setTimeout(() => {
                location.href = "../index.html"
            }, 1500)

        })
        .catch(err => {
            console.error("Erro ao cadastrar usuário:", err)

            res.innerHTML = `Erro ao cadastrar usuário.`
            res.style.color = 'red'
            res.style.textAlign = 'center'
            res.style.fontSize = '1.1rem'
        })

})
