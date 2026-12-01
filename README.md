# Biblioteca Comunitária - Front-end

Projeto em grupo desenvolvido no curso de Ciência da Computação da Uninassau Maceió. Este repositório é o front-end; o back-end (API em Spring Boot) fica no repositório `MBF202602003`.

## Integrantes

1. Jailton dos Santos Vieira Filho
2. Luiz Augusto Correia Freire
3. Luis Felipe Silva Oliveira
4. Darlan Lima Pereira da Silva
5. Pedro Henrique Nogueira de Araújo

## Sobre o projeto

Aplicação web para consultar e gerenciar o acervo de uma biblioteca comunitária. O front não guarda dados: ele conversa com a API REST do back-end, que cuida do banco (MySQL), do login (JWT) e das permissões.

<<<<<<< HEAD
Existem dois tipos de conta:
=======
Esta versão é a **área do usuário**: o leitor faz login e consulta o acervo de **livros** (listar, buscar e ordenar). Nenhuma rota de administrador é usada, e a tela não tem botões de cadastrar, editar ou excluir. A tela usa o componente reutilizável `RecursoPage` em modo somente leitura (`somenteLeitura`).
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

- **Usuário:** consulta os livros, vê os próprios empréstimos e altera os próprios dados.
- **Administrador:** faz tudo o que o usuário faz e também gerencia livros, empréstimos e usuários.

<<<<<<< HEAD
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
=======
- Listar os livros, 10 por página
- Buscar por título
- Ordenar por título, de A a Z ou de Z a A
- Ver uma mensagem clara quando algo dá errado (API fora do ar, sessão inválida etc.)

Colunas da tabela: **título** e **autor**.
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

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

<<<<<<< HEAD
| Tela                  | Método e rota                                                                 |
|-----------------------|-------------------------------------------------------------------------------|
| Login e cadastro      | `POST /Auth/login`, `POST /Auth/cadastro`                                     |
| Livros                | `GET /Auth/ListaLivros`, `POST /livro/buscaLivro`, `GET /livro/{id}`          |
| Perfil                | `GET /usuario/{id}/perfil`, `PATCH /usuario/{id}/trocaNome`, `trocaEmail`, `trocaSenha` |
| Livros (admin)        | `POST /ADM/livro/cadastro`, `PATCH /ADM/{id}/livro/trocarNome`, `trocarAutor`, `DELETE /ADM/{id}/livro/deletar` |
| Empréstimos (admin)   | `GET /ADM/listaEmprestimos`, `POST /ADM/fazerEmprestimo`, `PATCH /ADM/{id}/devolverlivro`, `DELETE /ADM/{id}/deletarEmprestimo` |
| Usuários (admin)      | `GET /ADM/listUsuarios`, `POST /Auth/ADMcadastro`                             |

O login devolve `{ token, expirationTime, id, nome, email, role }`. O front guarda isso no navegador e envia o token no cabeçalho `Authorization: Bearer ...`. Os erros chegam no formato `{ status, message, fields: [{ field, message }] }`.
=======
O front chama estas rotas do back-end (definidas em `src/api/livros.js`). São todas de usuário, nenhuma é de administrador:

| Método | Rota                                  | O que faz                                  |
| ------ | ------------------------------------- | ------------------------------------------ |
| GET    | `/Auth/ListaLivros?page=&size=&sort=` | Lista livros com paginação                 |
| POST   | `/livro/buscaLivro`                   | Busca por título (devolve a lista inteira) |

Na busca por título o back-end não pagina, então a ordenação e a paginação do resultado são feitas no próprio front.
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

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

A ideia central é o componente `RecursoPage`: ele faz listagem, busca, ordenação, paginação e formulário. O que a tela oferece depende do que a API da tela implementa (`criar` mostra "Novo", `atualizar` mostra "Editar", `excluir` mostra "Excluir"). Por isso Livros, Empréstimos e Usuários usam o mesmo componente.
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

A ideia central é o componente `RecursoPage`. Ele faz a listagem, a busca, a ordenação, a paginação e o formulário. A página de livros só diz qual API usar, quais colunas mostrar e quais campos o formulário tem. Para criar outro cadastro:

1. Em `src/api/`, criar um arquivo com `listar` (e `criar`, `atualizar` e `excluir`, se a tela não for somente leitura), usando `livros.js` como modelo
2. Criar `src/pages/NovaPage.jsx` copiando o formato de `LivrosPage.jsx`
3. Registrar a rota em `src/App.jsx`
4. Colocar o link no menu em `src/components/Layout.jsx`
>>>>>>> 9861c9530b6d06ffe76d243f44dac3191fda0256

## Problemas comuns

- **"Não foi possível conectar à API":** o back-end não está rodando. Suba ele na porta 8080.
- **"E-mail ou senha inválidos":** confira os dados. Se o banco foi recriado, crie a conta de novo.
- **403 em telas de administrador:** a conta não é de administrador.
- **Erro no `npm install` ou o Vite não inicia:** confira a versão do Node (`node -v`).
- **Erro de CORS depois do build:** o endereço do front não está em `CORS_ORIGINS` no `.env` do back-end.
- **Porta 5173 ocupada:** o Vite escolhe outra porta sozinho. Use a que aparecer no terminal.

## Observação sobre o e-mail

O token é gerado para o e-mail da conta. Por isso, depois de alterar o e-mail no perfil, o sistema desconecta e pede um novo login com o e-mail novo.
