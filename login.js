// Telas
const telaEscolha = document.getElementById("tela-escolha");
const telaEntrar = document.getElementById("tela-entrar");
const telaCriar = document.getElementById("tela-criar");

// Formulários e mensagem
const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const mensagemLogin = document.getElementById("mensagem-login");

function mostrarMensagem(texto, tipo) {
    mensagemLogin.textContent = texto;
    mensagemLogin.className = tipo
        ? `mensagem-status mensagem-status-${tipo}`
        : "mensagem-status";
}

// Mostra só uma das telas por vez
function mostrarTela(tela) {
    telaEscolha.hidden = tela !== telaEscolha;
    telaEntrar.hidden = tela !== telaEntrar;
    telaCriar.hidden = tela !== telaCriar;

    mostrarMensagem("");
}

document.getElementById("botao-ir-entrar").addEventListener("click", function () {
    mostrarTela(telaEntrar);
    document.getElementById("email-login").focus();
});

document.getElementById("botao-ir-criar").addEventListener("click", function () {
    mostrarTela(telaCriar);
    document.getElementById("nome-cadastro").focus();
});

document.querySelectorAll("[data-voltar]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        mostrarTela(telaEscolha);
    });
});

// ENTRAR NA CONTA
formLogin.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const email = document.getElementById("email-login").value.trim();
    const senha = document.getElementById("senha-login").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        mostrarMensagem("E-mail ou senha incorretos.", "erro");
        return;
    }

    window.location.href = "index.html";
});

// CRIAR CONTA
formCadastro.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome-cadastro").value.trim();
    const email = document.getElementById("email-cadastro").value.trim();
    const senha = document.getElementById("senha-cadastro").value;
    const tipoSolicitado = document.getElementById("tipo-cadastro").value;

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                tipo_solicitado: tipoSolicitado
            }
        }
    });

    if (error) {
        mostrarMensagem("Erro ao criar conta: " + error.message, "erro");
        return;
    }

    if (data.session) {
        window.location.href = "index.html";
        return;
    }

    formCadastro.reset();
    mostrarTela(telaEntrar);
    mostrarMensagem(
        "Conta criada! Confira seu e-mail para confirmar o cadastro antes de entrar.",
        "sucesso"
    );
});
