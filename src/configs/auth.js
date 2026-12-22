const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("Defina JWT_SECRET no arquivo .env (veja o .env.example).");
}

module.exports = {
  jwt: {
    secret: new TextEncoder().encode(secret),
    expiresIn: "1d"
  }
}
