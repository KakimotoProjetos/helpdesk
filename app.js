
/*
 * app.js
 * Cadastro e edicao de chamados.
 * Integrado ao Supabase.
 */

const formChamado = document.getElementById("form-chamado");
const mensagemStatus = document.getElementById("mensagem-status");

const campoNome = document.getElementById("nome");
const campoSetor = document.getElementById("setor");
const campoCategoria = document.getElementById("categoria");
const campoPrioridade = document.getElementById("prioridade");
const campoDescricao = document.getElementById("descricao");

const parametros = new URLSearchParams(window.location.search);
const idEdicao = parametros.get("editar");

let modoEdicao = false;
let enviandoFormulario = false;

// CARREGAR CHAMADO PARA EDICAO

async function carregarEdicao() {
    if (!idEdicao) return;

    try {
        const chamado = await buscarChamadoPorId(idEdicao);

        if (!chamado) {
            exibirMensagem("Chamado nao encontrado ou sem permissao.", "erro");
            formChamado.querySelector("button[type='submit']").disabled = true;
            return;
        }

        modoEdicao = true;

        campoNome.value = chamado.nome;
        campoSetor.value = chamado.setor;
        campoCategoria.value = chamado.categoria;
        campoPrioridade.value = chamado.prioridade;
        campoDescricao.value = chamado.descricao;

        campoNome.disabled = true;
        campoSetor.disabled = true;
        campoCategoria.disabled = true;

        document.querySelector("h1").textContent = "Editar chamado";

        formChamado.querySelector("button[type='submit']")
            .textContent = "Salvar alteracoes";

    } catch (erro) {
        console.error(erro);
        exibirMensagem("Erro ao carregar chamado.", "erro");
    }
}

// ENVIAR FORMULARIO

formChamado.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    if (enviandoFormulario) return;

    const dadosChamado = {
        nome: campoNome.value.trim(),
        setor: campoSetor.value.trim(),
        categoria: campoCategoria.value,
        prioridade: campoPrioridade.value,
        descricao: campoDescricao.value.trim()
    };

    if (!validarDadosChamado(dadosChamado)) {
        exibirMensagem(
            "Preencha todos os campos antes de enviar.",
            "erro"
        );
        return;
    }

    const botao = formChamado.querySelector("button[type='submit']");

    enviandoFormulario = true;
    botao.disabled = true;
    botao.textContent = "Salvando...";

    try {
        if (modoEdicao) {
            const sucesso = await atualizarChamado(idEdicao, {
                descricao: dadosChamado.descricao,
                prioridade: dadosChamado.prioridade
            });

            if (!sucesso) {
                throw new Error("Chamado nao encontrado ou sem permissao.");
            }

            alert("Chamado atualizado com sucesso!");
            window.location.href = "chamados.html";
            return;
        }

        const chamadoCriado = await salvarChamado(dadosChamado);

        exibirMensagem(
            `Chamado #${chamadoCriado.id} registrado com sucesso!`,
            "sucesso"
        );

        formChamado.reset();

    } catch (erro) {
        console.error("Erro no formulario:", erro);

        exibirMensagem(
            erro.message || "Nao foi possivel salvar o chamado.",
            "erro"
        );

    } finally {
        enviandoFormulario = false;
        botao.disabled = false;
        botao.textContent = modoEdicao
            ? "Salvar alteracoes"
            : "Registrar chamado";
    }
});

// VALIDAR DADOS

function validarDadosChamado(dados) {
    return (
        dados.nome !== "" &&
        dados.setor !== "" &&
        dados.categoria !== "" &&
        dados.prioridade !== "" &&
        dados.descricao !== ""
    );
}

// MENSAGENS

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className =
        `mensagem-status mensagem-status-${tipo}`;
}

// INICIAR

carregarEdicao();
