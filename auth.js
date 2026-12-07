
// Verifica se o usuário está logado
if (sessionStorage.getItem("helpdeskLogado") !== "true") {

    window.location.replace("login.html");

}

// Botão para sair da conta
const botaoSair = document.getElementById("botao-sair");

if (botaoSair) {

    botaoSair.addEventListener("click", function() {

        sessionStorage.removeItem("helpdeskLogado");

        window.location.href = "login.html";

    });

}
