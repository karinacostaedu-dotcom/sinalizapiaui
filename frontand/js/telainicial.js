// ELEMENTOS DA TELA

const loginForm = document.getElementById("loginForm");

const usuario = document.getElementById("usuario");

const senha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");

const mostrarSenha = document.getElementById("mostrarSenha");

const recuperarSenha = document.getElementById("recuperarSenha");

const criarConta = document.getElementById("criarConta");


// MOSTRAR E OCULTAR SENHA

mostrarSenha.addEventListener("click", function () {

    if (senha.type === "password") {

        senha.type = "text";

        mostrarSenha.textContent = "⊗";

    } else {

        senha.type = "password";

        mostrarSenha.textContent = "◉";

    }

});


// LOGIN

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = usuario.value.trim();

    const password = senha.value.trim();

    if (email === "" || password === "") {

        mensagem.textContent = "Preencha todos os campos.";

        return;

    }

    mensagem.textContent = "Acessando a plataforma...";

    // REDIRECIONAMENTO PARA O DASHBOARD

    setTimeout(function () {

        window.location.href = "dashboard.html";

    }, 800);

});


// RECUPERAR SENHA

recuperarSenha.addEventListener("click", function (event) {

    event.preventDefault();

    alert("A recuperação de senha estará disponível em breve!");

});


// CRIAR CONTA

criarConta.addEventListener("click", function () {

    alert("O cadastro de novos estudantes estará disponível em breve!");

});