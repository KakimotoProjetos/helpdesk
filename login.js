
const formLogin = document.getElementById("form-login");

const mensagemLogin = document.getElementById("mensagem-login");

// Se já estiver logado, vai para a página inicial
if (sessionStorage.getItem("helpdeskLogado") === "true") {
    window.location.replace("index.html");
}

formLogin.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "admin" && senha === "1234") {

        sessionStorage.setItem("helpdeskLogado", "true");

        window.location.href = "index.html";

    } else {

        mensagemLogin.textContent = "Usuário ou senha incorretos!";

        mensagemLogin.className =
            "mensagem-status mensagem-status-erro";

    }

});
