
/*
 * chamados.js
 * Listagem e gerenciamento de chamados.
 * Integrado ao Supabase e aos perfis de usuario.
 */

const containerLista = document.getElementById("lista-chamados");
const mensagemVazia = document.getElementById("mensagem-vazia");
const filtroStatus = document.getElementById("filtro-status");
const ordenarChamados = document.getElementById("ordenar-chamados");
const pesquisaChamado = document.getElementById("pesquisa-chamado");

const STATUS_DISPONIVEIS = [
    "Aberto",
    "Em andamento",
    "Resolvido"
];

let listaCompleta = [];
let usuarioLogado = null;
let perfilLogado = null;
let carregandoLista = false;

// EVENTOS

if (pesquisaChamado) {
    pesquisaChamado.addEventListener("input", renderizarLista);
}

if (filtroStatus) {
    filtroStatus.addEventListener("change", renderizarLista);
}

if (ordenarChamados) {
    ordenarChamados.addEventListener("change", renderizarLista);
}

// INICIALIZACAO

document.addEventListener("DOMContentLoaded", inicializarPagina);

async function inicializarPagina() {
    if (!containerLista) return;

    try {
        const usuario = await obterUsuarioAutenticado();

        usuarioLogado = usuario;

        const { data: perfil, error } = await supabaseClient
            .from("perfis")
            .select("nome, tipo_usuario")
            .eq("id", usuario.id)
            .single();

        if (error || !perfil) {
            throw new Error("Nao foi possivel carregar o perfil.");
        }

        perfilLogado = perfil;

        await renderizarLista();

    } catch (erro) {
        console.error(erro);

        mensagemVazia.hidden = false;
        mensagemVazia.textContent =
            "Nao foi possivel carregar os chamados.";
    }
}

// CARREGAR CHAMADOS

async function carregarChamados() {
    listaCompleta = await listarChamados();
}

// CONTADORES

function atualizarContadores(chamados) {
    const abertos = chamados.filter(
        chamado => chamado.status === "Aberto"
    ).length;

    const andamento = chamados.filter(
        chamado => chamado.status === "Em andamento"
    ).length;

    const resolvidos = chamados.filter(
        chamado => chamado.status === "Resolvido"
    ).length;

    document.getElementById("contador-abertos").textContent = abertos;
    document.getElementById("contador-andamento").textContent = andamento;
    document.getElementById("contador-resolvidos").textContent = resolvidos;
}

// RENDERIZAR LISTA

async function renderizarLista() {
    if (!containerLista || carregandoLista) return;

    carregandoLista = true;

    try {
        await carregarChamados();

        const statusSelecionado = filtroStatus?.value || "Todos";
        const tipoOrdenacao = ordenarChamados?.value || "recentes";
        const textoPesquisa = pesquisaChamado?.value || "";

        let chamados = listaCompleta.filter(chamado => {
            const texto = normalizarTexto(textoPesquisa);

            const correspondeTexto = [
                chamado.nome,
                chamado.setor,
                chamado.categoria,
                chamado.descricao,
                chamado.id
            ].some(valor =>
                normalizarTexto(valor).includes(texto)
            );

            const correspondeStatus =
                statusSelecionado === "Todos" ||
                chamado.status === statusSelecionado;

            return correspondeTexto && correspondeStatus;
        });

        chamados = ordenarLista(chamados, tipoOrdenacao);

        containerLista.replaceChildren();

        atualizarContadores(listaCompleta);

        if (chamados.length === 0) {
            mensagemVazia.hidden = false;
            mensagemVazia.textContent =
                "Nenhum chamado encontrado.";
            return;
        }

        mensagemVazia.hidden = true;

        chamados.forEach(chamado => {
            containerLista.appendChild(
                criarCartaoChamado(chamado)
            );
        });

    } catch (erro) {
        console.error("Erro ao renderizar:", erro);

        mensagemVazia.hidden = false;
        mensagemVazia.textContent =
            "Erro ao carregar os chamados.";

    } finally {
        carregandoLista = false;
    }
}

// ORDENACAO

function ordenarLista(chamados, tipoOrdenacao) {
    const lista = [...chamados];

    if (tipoOrdenacao === "antigos") {
        return lista.sort(
            (a, b) =>
                new Date(a.dataCriacao) -
                new Date(b.dataCriacao)
        );
    }

    if (tipoOrdenacao === "prioridade") {
        const peso = {
            Alta: 3,
            Media: 2,
            Média: 2,
            Baixa: 1
        };

        return lista.sort((a, b) => {
            const diferenca =
                (peso[b.prioridade] || 0) -
                (peso[a.prioridade] || 0);

            return diferenca ||
                new Date(b.dataCriacao) -
                new Date(a.dataCriacao);
        });
    }

    return lista.sort(
        (a, b) =>
            new Date(b.dataCriacao) -
            new Date(a.dataCriacao)
    );
}

// CRIAR CARTAO

function criarCartaoChamado(chamado) {
    const cartao = document.createElement("article");
    cartao.className = "cartao-chamado chamado-card";

    const id = Number(chamado.id);

    const proprio = chamado.usuario_id === usuarioLogado.id;

    const tipo = perfilLogado.tipo_usuario;

    const podeAlterarStatus =
        ["assistente", "diretor"].includes(tipo);

    const podeExcluir = tipo === "diretor";

    const dataFormatada = formatarData(chamado.dataCriacao);

    const topo = document.createElement("div");
    topo.className = "cartao-chamado-topo";

    const numero = document.createElement("span");
    numero.className = "numero-chamado";
    numero.textContent = `#${id}`;

    const prioridade = document.createElement("span");
    prioridade.className =
        `badge-prioridade prioridade${normalizarClasse(chamado.prioridade)}`;
    prioridade.textContent = chamado.prioridade;

    topo.append(numero, prioridade);

    const titulo = document.createElement("h2");
    titulo.className = "titulo-chamado";
    titulo.textContent = chamado.categoria;

    const descricao = document.createElement("p");
    descricao.className = "descricao-chamado";
    descricao.textContent = chamado.descricao;

    const detalhes = document.createElement("div");
    detalhes.className = "detalhes-chamado chamado-info";

    const solicitante = document.createElement("span");
    solicitante.textContent = `Solicitante: ${chamado.nome}`;

    const setor = document.createElement("span");
    setor.textContent = `Setor: ${chamado.setor}`;

    const data = document.createElement("span");
    data.textContent = `Aberto em: ${dataFormatada}`;

    detalhes.append(solicitante, setor, data);

    const rodape = document.createElement("div");
    rodape.className = "rodape-chamado";

    // STATUS

    if (podeAlterarStatus) {
        const grupoStatus = document.createElement("div");

        const rotulo = document.createElement("label");
        rotulo.className = "rotulo-status";
        rotulo.htmlFor = `status-${id}`;
        rotulo.textContent = "Status";

        const seletor = document.createElement("select");
        seletor.className = "select-status";
        seletor.id = `status-${id}`;
        seletor.dataset.id = id;

        STATUS_DISPONIVEIS.forEach(status => {
            const opcao = document.createElement("option");
            opcao.value = status;
            opcao.textContent = status;
            opcao.selected = status === chamado.status;
            seletor.appendChild(opcao);
        });

        seletor.addEventListener("change", aoMudarStatus);

        grupoStatus.append(rotulo, seletor);
        rodape.appendChild(grupoStatus);

    } else {
        const statusTexto = document.createElement("span");
        statusTexto.textContent = `Status: ${chamado.status}`;
        rodape.appendChild(statusTexto);
    }

    // EDITAR

    if (proprio) {
        const botaoEditar = document.createElement("button");

        botaoEditar.type = "button";
        botaoEditar.className = "botao-editar";
        botaoEditar.textContent = "Editar chamado";

        botaoEditar.addEventListener("click", () => {
            window.location.href = `index.html?editar=${id}`;
        });

        rodape.appendChild(botaoEditar);
    }

    // EXCLUIR

    if (podeExcluir) {
        const botaoExcluir = document.createElement("button");

        botaoExcluir.type = "button";
        botaoExcluir.className = "botao-excluir";
        botaoExcluir.textContent = "Excluir chamado";

        botaoExcluir.addEventListener("click", () => {
            aoExcluirChamado(id);
        });

        rodape.appendChild(botaoExcluir);
    }

    cartao.append(topo, titulo, descricao, detalhes, rodape);

    return cartao;
}

// ALTERAR STATUS

async function aoMudarStatus(evento) {
    const seletor = evento.currentTarget;

    const id = Number(seletor.dataset.id);
    const novoStatus = seletor.value;

    seletor.disabled = true;

    try {
        const sucesso = await atualizarStatus(id, novoStatus);

        if (!sucesso) {
            throw new Error("Chamado nao encontrado.");
        }

        await renderizarLista();

    } catch (erro) {
        console.error(erro);
        alert("Nao foi possivel atualizar o status.");

        await renderizarLista();

    } finally {
        seletor.disabled = false;
    }
}

// EXCLUIR CHAMADO

async function aoExcluirChamado(id) {
    const confirmar = confirm(
        `Deseja realmente excluir o chamado #${id}?`
    );

    if (!confirmar) return;

    try {
        const sucesso = await removerChamado(id);

        if (!sucesso) {
            throw new Error("Chamado nao encontrado.");
        }

        await renderizarLista();

    } catch (erro) {
        console.error(erro);
        alert("Nao foi possivel excluir esse chamado.");
    }
}

// FORMATAR DATA

function formatarData(dataIso) {
    const data = new Date(dataIso);

    if (Number.isNaN(data.getTime())) {
        return "Data nao disponivel";
    }

    return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short"
    }).format(data);
}

// NORMALIZAR TEXTO

function normalizarClasse(texto) {
    return normalizarTexto(texto)
        .replace(/[^a-z0-9]/g, "");
}
