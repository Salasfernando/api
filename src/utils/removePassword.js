// Devolve o usuário sem o hash da senha, para usar nas respostas da API.
function removePassword({ password, ...user }) {
  return user;
}

module.exports = removePassword;
