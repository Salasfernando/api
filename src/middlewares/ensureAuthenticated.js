const { jwtVerify } = require("jose");
const AppError = require("../utils/AppError");
const authConfig = require("../configs/auth");

async function ensureAuthenticated(request, response, next) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new AppError("JWT token não informado", 401);
  }

  const [, token] = authHeader.split(" ");

  try {
    const { payload } = await jwtVerify(token, authConfig.jwt.secret, {
      algorithms: ["HS256"]
    });

    request.user = {
      id: Number(payload.sub),
    };
  } catch {
    throw new AppError("JWT token inválido", 401);
  }

  return next();
}

module.exports = ensureAuthenticated;
