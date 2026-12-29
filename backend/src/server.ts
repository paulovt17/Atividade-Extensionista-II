
import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";

import cookiePlugin from "./plugins/cookie.js";
import jwtPlugin from "./plugins/jwt.js";
import authPlugin from "./plugins/auth.js";
import authRoutes from "./modules/auth/auth.routes.js";
import educationRoutes from "./modules/education/education.routes.js";
import attemptsRoutes from "./modules/attempts/attempts.routes.js";

const app = Fastify({
  logger: true,
  trustProxy: true,
});

// Registro dos plugins
const registerPlugins = async () => {
  // Permite a comunicação com o frontend
  
  const frontendUrl =
    process.env.FRONTEND_URL || "http://localhost:5173";

  await app.register(cors, {
    origin: frontendUrl,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });


  // Plugins de autenticação
  await app.register(cookiePlugin);
  await app.register(jwtPlugin);
  await app.register(authPlugin);

  // Rotas
  await app.register(authRoutes, { prefix: "/auth" })
  await app.register(educationRoutes, { prefix: "/education" });
  await app.register(attemptsRoutes, { prefix: "/education" });
};

// Rota inicial
app.get("/", async () => {
  return {
    message: "API do Quiz Educacional funcionando!"
  };
});

// Inicialização do servidor
const start = async () => {
  try {
    await registerPlugins();

    const port = Number(process.env.PORT) || 3333;

    await app.listen({
      port,
      host: "0.0.0.0"
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
