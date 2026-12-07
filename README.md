# Biblioteca Comunitária - Front-end

Projeto em grupo desenvolvido no curso de Ciência da Computação da Uninassau Maceió. Este repositório é o front-end; o back-end (API em Spring Boot) fica no repositório `MBF202602003`.

## Integrantes

1. Jailton dos Santos Vieira Filho - **Usuário:** `jailtonVieira`.
2. Luiz Augusto Correia Freire - **Usuário:** `Augusto-dev0`.
3. Luis Felipe Silva Oliveira - **Usuário:** `Fellipe07yt`.
4. Darlan Lima Pereira da Silva - **Usuário:** `Isdarlan`.
5. Pedro Henrique Nogueira de Araújo - **Usuário:** `coisaaleatorea`.

## Sobre o projeto

Aplicação web para consultar e gerenciar o acervo de uma biblioteca comunitária. O front não guarda dados: ele conversa com a API REST do back-end, que cuida do banco (MySQL), do login (JWT) e das permissões.

##  HEAD
Existem dois tipos de conta:
=======
Esta versão é a **área do usuário**: o leitor faz login e consulta o acervo de **livros** (listar, buscar e ordenar). Nenhuma rota de administrador é usada, e a tela não tem botões de cadastrar, editar ou excluir. A tela usa o componente reutilizável `RecursoPage` em modo somente leitura (`somenteLeitura`).

- **Usuário:** consulta os livros, vê os próprios empréstimos e altera os próprios dados.
- **Administrador:** faz tudo o que o usuário faz e também gerencia livros, empréstimos e usuários.

## Funcionalidades

**Para todos os usuários logados**

- Criar conta e entrar (login com token JWT, que expira em 1 hora)
- Listar livros (10 por página), buscar por título e ordenar de A a Z ou de Z a A
- Ver os detalhes de um livro
- Ver o perfil e a lista dos próprios empréstimos
- Alterar nome, e-mail e senha

**Só para administradores**

- Cadastrar, editar e excluir livros
- Registrar empréstimos (prazo de 30 dias), devolver livros e excluir registros de empréstimo
- Listar os usuários cadastrados
- Cadastrar outro administrador

**Em todas as telas**

- Modo claro e escuro (o botão no cabeçalho lembra a escolha; na primeira visita segue o sistema)
- Mensagens de erro vindas da API, com os campos inválidos destacados no formulário
- Aviso de sessão expirada e volta automática para o login
- Listar os livros, 10 por página
- Buscar por título
- Ordenar por título, de A a Z ou de Z a A
- Ver uma mensagem clara quando algo dá errado (API fora do ar, sessão inválida etc.)

## Tecnologias usadas

- React 19
- React Router 7 (navegação entre as telas)
- Vite 8 (servidor de desenvolvimento e build)
- Oxlint (verificação de código) e Prettier (formatação)

## Como rodar

### O que precisa estar instalado

- Node.js 20.19 ou superior (ou 22.12 ou superior) e npm
- O back-end da biblioteca rodando em `http://localhost:8080` (veja o README do repositório `MBF202602003`). Sem ele a tela abre, mas o login e as listas mostram erro de conexão.

### Passo a passo

1. Clone o repositório e entre na pasta:

```bash
git clone https://github.com/Augusto-dev0/Trabalho-front-end.git
cd Trabalho-front-end
```

2. Instale as dependências:

```bash
npm install
```

3. Suba o back-end (porta 8080).

4. Inicie o front-end:

```bash
npm run dev
```

5. Abra `http://localhost:5173` no navegador.

Em desenvolvimento não precisa configurar nada. O Vite pega as chamadas que começam com `/api` e repassa para `http://localhost:8080`, então não tem problema de CORS.

### Como entrar

- **Usuário comum:** clique em "Criar conta" e depois entre com o e-mail e a senha cadastrados.
- **Administrador:** use o e-mail e a senha definidos em `ADMIN_EMAIL` e `ADMIN_SENHA` no `.env` do back-end. Esse administrador é criado automaticamente quando o back-end sobe. Depois de logado, ele pode cadastrar outros em "Novo administrador".

## Scripts

| Comando           | Para que serve                             |
|-------------------|--------------------------------------------|
| `npm run dev`     | Roda o projeto em modo de desenvolvimento  |
| `npm run build`   | Gera a versão final na pasta `dist/`       |
| `npm run preview` | Abre localmente a versão gerada pelo build |
| `npm run lint`    | Procura problemas no código                |
| `npm run format`  | Formata o código com o Prettier            |

## Configuração para produção

O endereço da API vem da variável `VITE_API_URL`. Em desenvolvimento ela fica apagada. Para gerar o build apontando para uma API real, copie o `.env.example` para `.env`, tire o `#` da linha e informe o endereço. O back-end precisa liberar esse endereço do front em `CORS_ORIGINS`.

## Rotas da API usadas


| Tela                  | Método e rota                                                                 |
|-----------------------|-------------------------------------------------------------------------------|
| Login e cadastro      | `POST /Auth/login`, `POST /Auth/cadastro`                                     |
| Livros                | `GET /Auth/ListaLivros`, `POST /livro/buscaLivro`, `GET /livro/{id}`          |
| Perfil                | `GET /usuario/{id}/perfil`, `PATCH /usuario/{id}/trocaNome`, `trocaEmail`, `trocaSenha` |
| Livros (admin)        | `POST /ADM/livro/cadastro`, `PATCH /ADM/{id}/livro/trocarNome`, `trocarAutor`, `DELETE /ADM/{id}/livro/deletar` |
| Empréstimos (admin)   | `GET /ADM/listaEmprestimos`, `POST /ADM/fazerEmprestimo`, `PATCH /ADM/{id}/devolverlivro`, `DELETE /ADM/{id}/deletarEmprestimo` |
| Usuários (admin)      | `GET /ADM/listUsuarios`, `POST /Auth/ADMcadastro`                             |

-  O login devolve `{ token, expirationTime, id, nome, email, role }`. O front guarda isso no navegador e envia o token no cabeçalho `Authorization: Bearer ...`. Os erros chegam no formato `{ status, message, fields: [{ field, message }] }`.

O front chama estas rotas do back-end (definidas em `src/api/livros.js`). São todas de usuário, nenhuma é de administrador:

| Método | Rota                                  | O que faz                                  |
| ------ | ------------------------------------- | ------------------------------------------ |
| GET    | `/Auth/ListaLivros?page=&size=&sort=` | Lista livros com paginação                 |
| POST   | `/livro/buscaLivro`                   | Busca por título (devolve a lista inteira) |

Na busca por título o back-end não pagina, então a ordenação e a paginação do resultado são feitas no próprio front

## Estrutura de pastas

```
Trabalho-front-end/
├── public/                    favicon
├── src/
│   ├── api/
<<<<<<< HEAD
│   │   ├── http.js            cliente HTTP único (URL base, token, erros)
│   │   ├── sessao.js          token, dados do usuário e validade da sessão
│   │   ├── auth.js            login, cadastro e logout
│   │   ├── livros.js          chamadas de livros (usuário e administrador)
│   │   ├── emprestimos.js     chamadas de empréstimos (administrador)
│   │   ├── usuarios.js        perfil e listagem de usuários
│   │   └── paginacao.js       converte o Page do Spring para o formato das telas
│   ├── components/
│   │   ├── Layout.jsx         cabeçalho e menu (muda para administrador)
│   │   ├── RotaProtegida.jsx  exige login e, se pedido, papel de administrador
│   │   ├── RecursoPage.jsx    tela de lista e CRUD reutilizável
│   │   ├── FormularioSimples.jsx  formulário curto (perfil, novo administrador)
│   │   ├── Campo.jsx          campo de formulário (input, textarea e select)
│   │   ├── Paginacao.jsx      botões de paginação
│   │   └── BotaoTema.jsx      alterna modo claro e escuro
│   ├── pages/                 Login, Cadastro, Livros, LivroDetalhe, Perfil,
│   │                          Emprestimos, Usuarios, NovoAdmin, NaoEncontrada
│   ├── App.jsx                rotas
│   ├── formatar.js            datas e situação do empréstimo
│   ├── tema.js                tema claro e escuro
│   ├── main.jsx               ponto de entrada
│   └── styles.css             estilos e cores do projeto
├── .env.example               modelo de variáveis de ambiente
├── .prettierrc                regras de formatação
├── vite.config.js             configuração do Vite e proxy da API
└── package.json
```

- A ideia central é o componente `RecursoPage`: ele faz listagem, busca, ordenação, paginação e formulário. O que a tela oferece depende do que a API da tela implementa (`criar` mostra "Novo", `atualizar` mostra "Editar", `excluir` mostra "Excluir"). Por isso Livros, Empréstimos e Usuários usam o mesmo componente.
=======
│   │   ├── http.js          cliente HTTP único (URL base, token, tratamento de erro)
│   │   ├── auth.js          login e cadastro de usuário
│   │   └── livros.js        chamadas de livros (listar e buscar)
│   ├── components/
│   │   ├── Layout.jsx       cabeçalho e menu
│   │   ├── RecursoPage.jsx  tela de CRUD reutilizável
│   │   ├── Campo.jsx        campo de formulário
│   │   └── Paginacao.jsx    botões de paginação
│   ├── pages/
│   │   ├── LivrosPage.jsx   tela de consulta de livros
│   │   ├── Login.jsx
│   │   └── Cadastro.jsx
│   ├── App.jsx              rotas
│   ├── main.jsx             ponto de entrada
│   └── styles.css           estilos
├── .env.example             modelo de variáveis de ambiente
├── vite.config.js           configuração do Vite e proxy da API
└── package.json
```
### Requisitos funcionais

RF01: O sistema deve permitir o cadastro de usuários.
RF02: O sistema deve permitir login e logout.
RF03: O sistema deve permitir editar as informações do usuário.
RF04: O sistema deve permitir cadastrar, editar e excluir livros.
RF05: O sistema deve permitir cadastrar, editar e excluir categorias,
autores e editoras.
RF06: O sistema deve permitir buscar livros.
RF07: O sistema deve permitir reservar um livro.
RF08: O sistema deve permitir registrar o empréstimo de um livro.
RF09: O sistema deve permitir registrar a devolução de um livro.
RF10: O sistema deve calcular e registrar a multa em caso de atraso na
devolução.

### requisitos não funcionais 

RNF01: A interface deve ser simples e intuitiva, com navegação por menu e formulários
claros.
RNF02: As senhas dos usuários devem ser armazenadas de forma criptografada.
RNF03: O acesso às funcionalidades deve ser controlado conforme o perfil do usuário.
RNF04: O sistema deve armazenar as informações em um banco de dados relacional.
RNF05: As consultas devem retornar resultados em até 2 segundos.
RNF06: O sistema deve validar os dados informados nos cadastros e exibir os erros ao
usuário.
RNF07: O sistema deve manter a integridade das informações armazenadas.
RNF08: O sistema deve ser organizado de forma a facilitar manutenção e futuras
atualizações.
RNF09: O acesso ao sistema deve exigir autenticação por token.
RNF10: O sistema deve funcionar nos navegadores atuaos.
## Observação sobre o e-mail

### Regras de negócio

RN01: Um usuário precisa estar cadastrado para realizar empréstimos.
RN02: Um livro só pode ser emprestado se estiver disponível.
RN03: Cada empréstimo registra a data de retirada, e a data prevista de devolução é de
7 dias após a retirada.
RN04: Um usuário pode ter no máximo 3 empréstimos ativos ao mesmo tempo.
RN05: Um usuário com empréstimo atrasado não pode realizar novos empréstimos.
RN06: A devolução de um livro atualiza automaticamente sua disponibilidade.
RN07: Somente administradores podem cadastrar, editar ou remover livros.
RN08: Um livro com empréstimo ativo não pode ser excluído

O token é gerado para o e-mail da conta. Por isso, depois de alterar o e-mail no perfil, o sistema desconecta e pede um novo login com o e-mail novo.
