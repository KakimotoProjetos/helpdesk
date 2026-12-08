
// Verificar se existe um usuario conectado
async function protegerPagina() {

    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        window.location.replace("login.html");
    }

}

// Executar a verificacao
protegerPagina();

// Botao para sair
const botaoSair = document.getElementById("botao-sair");

if (botaoSair) {

    botaoSair.addEventListener("click", async function() {

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            alert("Nao foi possivel sair da conta.");
            return;
        }

        window.location.href = "login.html";

    });

}
