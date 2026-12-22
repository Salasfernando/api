<h1 align="center">📒 RocketNotes API</h1>

<p align="center">
  <strong>API REST para guardar notas com tags e links.</strong><br>
  Back-end do RocketNotes, projeto do curso Explorer da Rocketseat.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20+-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 20 ou superior">
  <img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 4">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT">
</p>

<p align="center">
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-como-usar">Como usar</a> •
  <a href="#-rotas">Rotas</a> •
  <a href="#-estrutura">Estrutura</a> •
  <a href="#%E2%80%8D-autor">Autor</a>
</p>

---

## 🔗 Front-end

Esta API atende a interface em React do repositório [**rocketnotes**](https://github.com/Salasfernando/rocketnotes).

---

## ✨ Funcionalidades

| Recurso | O que faz |
|---|---|
| 👤 **Usuários** | Cadastro e atualização de nome, e-mail e senha |
| 🔐 **Login** | Autenticação por token JWT, válido por 1 dia |
| 🔑 **Senhas** | Guardadas com hash bcrypt; a troca exige a senha antiga |
| 📝 **Notas** | Criação, listagem, detalhes e exclusão |
| 🏷️ **Tags e links** | Cada nota pode ter várias tags e vários links |
| 🔎 **Busca** | Filtro por título e por tags |
| 🖼️ **Foto de perfil** | Envio de imagem, com troca da foto anterior |

---

## 🛠 Tecnologias

- **Servidor:** Node.js e Express 4
- **Banco de dados:** SQLite, com Knex (consultas e migrations)
- **Autenticação:** jose (JWT) e bcryptjs
- **Envio de arquivos:** Multer

---

## 🚀 Como usar

### Pré-requisito

- [Node.js](https://nodejs.org) 20.19 ou superior

### Rodar no computador

```bash
git clone https://github.com/Salasfernando/api.git
cd api
npm install
cp .env.example .env
npm run migrate
```

Gere um segredo e cole em `JWT_SECRET`, no arquivo `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Depois, inicie a API:

```bash
npm run dev
```

A API fica disponível em **http://localhost:3333**.

### Configuração

| Variável | Para que serve |
|---|---|
| `JWT_SECRET` | Segredo que assina os tokens (obrigatório) |
| `PORT` | Porta da API (padrão: `3333`) |

### Comandos

| Comando | Para que serve |
|---|---|
| `npm run dev` | Inicia a API e reinicia a cada alteração no código |
| `npm start` | Inicia a API |
| `npm run migrate` | Cria as tabelas de notas, tags e links |

---

## 📡 Rotas

As rotas com 🔒 exigem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | O que faz |
|---|---|---|
| `POST` | `/users` | Cadastra um usuário |
| `PUT` | `/users` 🔒 | Atualiza nome, e-mail ou senha |
| `PATCH` | `/users/avatar` 🔒 | Envia a foto de perfil (campo `avatar`) |
| `POST` | `/sessions` | Faz o login e devolve o token |
| `GET` | `/notes?title=&tags=` 🔒 | Lista e filtra as notas |
| `POST` | `/notes` 🔒 | Cria uma nota |
| `GET` | `/notes/:id` 🔒 | Mostra uma nota com tags e links |
| `DELETE` | `/notes/:id` 🔒 | Exclui uma nota |
| `GET` | `/tags` 🔒 | Lista as tags do usuário |
| `GET` | `/files/:arquivo` | Abre uma foto enviada |

> Cada usuário só vê e exclui as próprias notas.

### Exemplos

**Login:** `POST /sessions`

```json
{
  "email": "maria@exemplo.com",
  "password": "sua-senha"
}
```

**Criar nota:** `POST /notes`

```json
{
  "title": "Estudar Node.js",
  "description": "Revisar middlewares e rotas",
  "tags": ["node", "express"],
  "links": ["https://nodejs.org"]
}
```

**Resposta de erro**

```json
{
  "status": "error",
  "message": "E-mail e/ou senha incorreta"
}
```

---

## 📁 Estrutura

```text
api/
├── src/
│   ├── configs/        # Autenticação e envio de arquivos
│   ├── controllers/    # Regras de cada recurso
│   ├── database/       # Conexão, migrations e banco SQLite
│   ├── middlewares/    # Verificação do token
│   ├── providers/      # Gravação de arquivos em disco
│   ├── routes/         # Rotas da API
│   ├── utils/          # Classe de erro
│   └── server.js       # Início da aplicação
├── tmp/                # Arquivos enviados
└── knexfile.js         # Configuração do Knex
```

---

## 👨‍💻 Autor

**Fernando Salas Ferreira**
*Desenvolvedor Full-Stack e fundador da Salas Tech*

- 🌐 Site: [salastech.com.br](https://www.salastech.com.br)
- 💼 LinkedIn: [salas-fernando](https://www.linkedin.com/in/salas-fernando/)
- 🐙 GitHub: [@Salasfernando](https://github.com/Salasfernando)

---

## 📄 Licença

Licença **ISC**, conforme o `package.json`.

---

<p align="center">Desenvolvido com 💻 e ☕ por <strong>Salas Tech</strong>.</p>
