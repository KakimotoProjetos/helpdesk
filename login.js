
// Elementos da tela
const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const mensagemLogin = document.getElementById("mensagem-login");

// Mostrar mensagens
function mostrarMensagem(texto) {
    mensagemLogin.textContent = texto;
}

// Verificar se ja existe uma sessao
async function verificarLogin() {
    const { data } = await supabaseClient.auth.getSession();

    if (data.session) {
        window.location.href = "index.html";
    }
}

verificarLogin();

// ENTRAR NA CONTA
formLogin.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const email = document.getElementById("email-login").value.trim();
    const senha = document.getElementById("senha-login").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        mostrarMensagem("E-mail ou senha incorretos.");
        return;
    }

    window.location.href = "index.html";
});

// CRIAR CONTA
formCadastro.addEventListener("submit", async function(evento) {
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
        mostrarMensagem("Erro ao criar conta: " + error.message);
        return;
    }

    if (data.session) {
        mostrarMensagem("Conta criada com sucesso!");
        window.location.href = "index.html";
    } else {
        mostrarMensagem(
            "Conta criada! Confira seu e-mail para confirmar o cadastro antes de entrar."
        );
    }

    formCadastro.reset();
});
