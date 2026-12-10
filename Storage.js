/*
 * Storage.js
 * Camada de dados do HelpDesk Escolar, agora usando o Supabase.
 * Todas as funções são assíncronas: use "await" ao chamá-las.
 */

// Converte uma linha do banco para o formato que as telas já usam.
function converterChamado(linha) {
    return {
        id: linha.id,
        userId: linha.user_id,
        nome: linha.nome,
        setor: linha.setor,
        categoria: linha.categoria,
        prioridade: linha.prioridade,
        descricao: linha.descricao,
        status: linha.status,
        dataCriacao: linha.created_at
    };
}

// Retorna o tipo do usuário logado: "aluno", "professor" ou "diretor".
async function obterTipoUsuario() {
    const { data: sessao } = await supabaseClient.auth.getSession();

    if (!sessao.session) {
        return null;
    }

    const { data, error } = await supabaseClient
        .from("profiles")
        .select("tipo")
        .eq("id", sessao.session.user.id)
        .single();

    if (error) {
        console.error("Erro ao buscar o tipo do usuário:", error);
        return "aluno";
    }

    return data.tipo;
}

// O banco já filtra: aluno recebe só os seus, diretor recebe todos.
async function listarChamados() {
    const { data, error } = await supabaseClient
        .from("chamados")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Erro ao carregar os chamados:", error);
        return [];
    }

    return data.map(converterChamado);
}

async function buscarChamadoPorId(id) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .select("*")
        .eq("id", Number(id))
        .maybeSingle();

    if (error || !data) {
        return null;
    }

    return converterChamado(data);
}

async function salvarChamado(dadosChamado) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .insert({
            nome: dadosChamado.nome,
            setor: dadosChamado.setor,
            categoria: dadosChamado.categoria,
            prioridade: dadosChamado.prioridade,
            descricao: dadosChamado.descricao
        })
        .select()
        .single();

    if (error) {
        console.error("Erro ao salvar o chamado:", error);
        return null;
    }

    return converterChamado(data);
}

async function atualizarStatus(id, novoStatus) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .update({ status: novoStatus })
        .eq("id", Number(id))
        .select();

    // Se a regra de segurança bloquear, data vem vazio.
    return !error && data.length > 0;
}

async function atualizarChamado(id, novosDados) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .update({
            descricao: novosDados.descricao,
            prioridade: novosDados.prioridade
        })
        .eq("id", Number(id))
        .select();

    return !error && data.length > 0;
}

async function removerChamado(id) {
    const { data, error } = await supabaseClient
        .from("chamados")
        .delete()
        .eq("id", Number(id))
        .select();

    return !error && data.length > 0;
}

// Pesquisa em uma lista que já foi carregada (sem acessar o banco de novo).
function filtrarPorTexto(chamados, texto) {
    const limpar = (valor) => String(valor || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const pesquisa = limpar(texto).trim();

    if (pesquisa === "") {
        return chamados;
    }

    return chamados.filter((chamado) =>
        limpar(chamado.nome).includes(pesquisa) ||
        limpar(chamado.descricao).includes(pesquisa)
    );
}
