Relatório de Testes – HelpDesk Escolar
Data: 10/12/2026
Integrantes: Eduarda Kakimoto e Lorena 

 Sobre o projeto
O HelpDesk Escolar é um sistema criado para facilitar a comunicação e a resolução de problemas dentro da escola. Nele, os usuários podem abrir chamados, acompanhar suas solicitações e consultar atualizações.
O sistema possui três tipos de usuários: aluno, professor e diretor. Cada um possui suas próprias funções e permissões.
O projeto foi desenvolvido utilizando HTML, CSS e JavaScript, com o Supabase para armazenar os dados e gerenciar o acesso dos usuários.

 Funcionalidades desenvolvidas
Durante o desenvolvimento, foram criadas as seguintes funcionalidades:
    • Cadastro de usuários e login.
    • Separação dos perfis de aluno, professor e diretor.
    • Abertura de novos chamados.
    • Edição e exclusão de chamados.
    • Listagem dos chamados cadastrados.
    • Pesquisa por nome ou descrição.
    • Filtros por status.
    • Organização dos chamados por data e prioridade.
    • Contadores para mostrar a quantidade de chamados em cada situação.
    • Atualização do status dos chamados pelo diretor.
    • Integração com o banco de dados Supabase.
    
 Testes realizados
Foram analisadas as principais funções do sistema para verificar se estavam funcionando corretamente.
Login e cadastro:
    • A tela de login abre normalmente.
    • É possível alternar entre entrar e criar uma conta.
    • O sistema verifica os dados de acesso.
    • O cadastro possui validação dos campos.
    • O botão de sair encerra a sessão.
Abertura de chamados:
    • O sistema impede o envio de formulários vazios.
    • Os campos são verificados antes do envio.
    • Os chamados são enviados para o banco de dados.
    • O formulário é limpo após o cadastro.
Listagem de chamados:
    • Os chamados podem ser pesquisados pelo nome ou descrição.
    • É possível filtrar por status.
    • A lista pode ser organizada por data e prioridade.
    • Os contadores mostram os chamados de acordo com seus status.
    • O sistema apresenta uma mensagem quando não existem resultados.
Edição e exclusão:
    • É possível editar informações de um chamado.
    • A exclusão possui uma confirmação antes de acontecer.
    • O sistema atualiza a lista após as alterações.
Interface:
    • As páginas possuem uma identidade visual própria.
    • O sistema utiliza cores, fontes e elementos visuais padronizados.
    • A interface se adapta a telas menores.
    • Os campos podem ser acessados utilizando o teclado.
    
 Melhorias realizadas no projeto
Durante o desenvolvimento, o sistema passou por algumas mudanças para melhorar seu funcionamento e organização.
    • Integração com o Supabase para substituir o armazenamento local dos dados.
    • Implementação do sistema de autenticação.
    • Criação dos diferentes tipos de usuários.
    • Organização dos arquivos JavaScript em partes separadas.
    • Adição de filtros e ferramentas de pesquisa.
    • Melhorias na aparência das páginas.
    • Adição de mensagens para informar o usuário sobre suas ações.
    • Implementação de validações nos formulários.
    
 Segurança do sistema
O projeto também conta com alguns cuidados para proteger as informações dos usuários.
    • Utilização do Supabase Auth para controlar o acesso.
    • Separação dos usuários por tipo de perfil.
    • Verificação dos campos antes de enviar informações.
    • Uso de textContent para exibir textos com mais segurança.
    • Utilização das regras RLS do Supabase para controlar o acesso aos dados.
    
 Diário de bordo
Durante a criação do HelpDesk Escolar, o projeto foi desenvolvido em algumas etapas:
1. Criação da estrutura: desenvolvimento das páginas principais e do formulário para abertura de chamados.
2. Organização dos chamados: criação da lista, dos filtros, da pesquisa e dos contadores.
3. Edição e exclusão: implementação das opções para modificar e remover chamados.
4. Banco de dados: integração com o Supabase para armazenar as informações.
5. Sistema de login: criação do cadastro, login e controle de acesso.
6. Perfis de usuários: separação das funções de alunos, professores e diretores.
7. Identidade visual: escolha das cores, fontes e organização dos elementos das páginas.
8. Testes: análise das funcionalidades e revisão do código para melhorar o funcionamento do sistema.
   
 O que aprendemos
Durante o desenvolvimento, foi possível aprender mais sobre a criação de sites e a integração com bancos de dados.
Também foi possível entender melhor como funciona a autenticação de usuários, a organização do código JavaScript e a importância de validar as informações antes de enviá-las.
Outro aprendizado importante foi perceber que a segurança não depende apenas da interface, mas também das configurações do banco de dados.

 Conclusão
O desenvolvimento do HelpDesk Escolar permitiu colocar em prática conhecimentos de HTML, CSS, JavaScript e banco de dados.
Ao longo do projeto, foram adicionadas diversas funcionalidades, como cadastro, login, abertura de chamados, pesquisa, filtros e gerenciamento das solicitações.
Além de desenvolver as funções principais, também trabalhamos na organização do código, na aparência do sistema e na experiência dos usuários.
No final, o projeto se tornou um sistema mais completo e organizado, atendendo à proposta de facilitar o registro e o acompanhamento de problemas dentro do ambiente escolar.
