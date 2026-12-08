
/*
 * Storage.js
 * Camada de persistencia do HelpDesk Escolar.
 * Armazenamento centralizado no Supabase.
 */

function normalizarTexto(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

async function obterUsuarioAutenticado() {
    const { data, error } =
        await supabaseClient.auth.getUser();

    if (error || !data.user) {
        throw new Error("Usuario nao autenticado.");
    }

    return data.user;
}

function converterChamado(registro) {
    return {
        id: registro.id,
        usuario_id: registro.usuario_id,
        nome: registro.nome,
        setor: registro.setor,
        categoria: registro.categoria,
        titulo: registro.titulo,
        descricao: registro.descricao,
        prioridade: registro.prioridade,
        status: registro.status,
        dataCriacao: registro.criado_em,
        atualizadoEm: registro.atualizado_em
    };
}

// LISTAR CHAMADOS

async function listarChamados() {
    const { data, error } = await supabaseClient
        .from("chamados")
        .select("*")
        .order("criado_em", { ascending: false });

    if (error) {
        console.error("Erro ao listar chamados:", error);
        throw error;
    }

    return data.map(converterChamado);
}

// SALVAR CHAMADO

async function salvarChamado(dadosChamado) {
    const usuario = await obterUsuarioAutenticado();

    const { data, error } = await supabaseClient
        .from("chamados")
        .insert({
            usuario_id: usuario.id,
            titulo: dadosChamado.categoria,
            nome: dadosChamado.nome,
            setor: dadosChamado.setor,
            categoria: dadosChamado.categoria,
            descricao: dadosChamado.descricao,
            prioridade: dadosChamado.prioridade,
            status: "Aberto"
        })
        .select()
        .single();

    if (error) {
        console.error("Erro ao salvar chamado:", error);
        throw error;
    }

    return converterChamado(data);
}

// ATUALIZAR STATUS

async function atualizarStatus(id, novoStatus) {
    const { data, error } = await supabaseClient.rpc(
        "alterar_status_chamado",
        {
            p_id: Number(id),
            p_status: novoStatus
        }
    );

    if (error) {
        console.error("Erro ao atualizar status:", error);
        throw error;
    }

    return data === true;
}

async function atualizaStatus(id, novoStatus) {
    return atualizarStatus(id, novoStatus);
}

// ATUALIZAR CHAMADO

async function atualizarChamado(id, novosDados) {
    const { error, count } = await supabaseClient
        .from("chamados")
        .update({
            descricao: novosDados.descricao,
            prioridade: novosDados.prioridade,
            atualizado_em: new Date().toISOString()
        })
        .eq("id", Number(id));

    if (error) {
        console.error("Erro ao atualizar chamado:", error);
        throw error;
    }

    // Confirma se o registro realmente existe e pode ser atualizado.
    if (count === 0) {
        return false;
    }

    return true;
}

// BUSCAR CHAMADO POR ID

async function buscarChamadoPorId(id) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .select("*")
        .eq("id", Number(id))
        .maybeSingle();

    if (error) {
        console.error("Erro ao buscar chamado:", error);
        throw error;
    }

    return data ? converterChamado(data) : null;
}

// FILTRAR POR STATUS

async function filtrarPorStatus(status) {
    const chamados = await listarChamados();

    if (!status || status === "Todos") {
        return chamados;
    }

    return chamados.filter(
        chamado => chamado.status === status
    );
}

// PESQUISAR CHAMADOS

async function buscarChamadosPorTexto(texto) {
    const chamados = await listarChamados();
    const pesquisa = normalizarTexto(texto);

    if (!pesquisa) {
        return chamados;
    }

    return chamados.filter(chamado => {
        return [
            chamado.nome,
            chamado.setor,
            chamado.categoria,
            chamado.descricao,
            chamado.id
        ].some(valor =>
            normalizarTexto(valor).includes(pesquisa)
        );
    });
}

// EXCLUIR CHAMADO

async function removerChamado(id) {
    const { data, error } = await supabaseClient.rpc(
        "excluir_chamado",
        {
            p_id: Number(id)
        }
    );

    if (error) {
        console.error("Erro ao excluir chamado:", error);
        throw error;
    }

    return data === true;
}

async function removerChamados(id) {
    return removerChamado(id);
}

// LIMPAR ARMAZENAMENTO LOCAL ANTIGO
// Nao exclui registros do Supabase.

function limparTodosChamados() {
    localStorage.removeItem("chamadas");
}
