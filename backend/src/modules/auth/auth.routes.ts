
import type { FastifyPluginAsync } from "fastify";
import { registerSchema, loginSchema } from "./auth.schemas.js";
import {
  registerUser,
  authenticateUser,
  getAuthenticatedUser,
  deleteUserAccount,
} from "./auth.service.js";

const isProduction = process.env.NODE_ENV === "production";

const authCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? ("none" as const) : ("lax" as const),
  path: "/",
};

const authRoutes: FastifyPluginAsync = async (fastify) => {

  // CADASTRO
  fastify.post("/register", async (request, reply) => {
    const validation = registerSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        message: "Dados inválidos.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    try {
      const user = await registerUser(validation.data);

      return reply.code(201).send({
        message: "Usuário cadastrado com sucesso!",
        user
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "EMAIL_ALREADY_EXISTS"
      ) {
        return reply.code(409).send({
          message: "Este e-mail já está cadastrado."
        });
      }

      request.log.error(error);

      return reply.code(500).send({
        message: "Não foi possível realizar o cadastro."
      });
    }
  });

  // LOGIN
  fastify.post("/login", async (request, reply) => {
    const validation = loginSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        message: "Dados inválidos.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    try {
      const user = await authenticateUser(validation.data);

      if (!user) {
        return reply.code(401).send({
          message: "E-mail ou senha incorretos."
        });
      }

      const token = fastify.jwt.sign(
        {
          sub: user.id
        },
        {
          expiresIn: "7d"
        }
      );

      reply.setCookie("quiz_token", token, {
        ...authCookieOptions,
        maxAge: 7 * 24 * 60 * 60,
      });

      return reply.code(200).send({
        message: "Login realizado com sucesso!",
        user
      });
    } catch (error) {
      request.log.error(error);

      return reply.code(500).send({
        message: "Não foi possível realizar o login."
      });
    }
  });

  //LOGOUT
  fastify.post("/logout", async (_request, reply) => {
    reply.clearCookie("quiz_token", authCookieOptions);

    return reply.code(200).send({
        message: "Logout realizado com sucesso!"
    });
  });
  
  // USUÁRIO AUTENTICADO
  fastify.get(
  "/me",
  {
    preHandler: [fastify.authenticate]
  },
  async (request, reply) => {
    try {
      const user = await getAuthenticatedUser(request.user.sub);

      if (!user) {
        reply.clearCookie("quiz_token", authCookieOptions);

        return reply.code(401).send({
          message: "Usuário não encontrado."
        });
      }

      return reply.code(200).send({
        user
      });
    } catch (error) {
      request.log.error(error);

      return reply.code(500).send({
        message: "Não foi possível consultar o usuário."
      });
    }
  }
);

// EXCLUSÃO DA CONTA
fastify.delete(
  "/me",
  {
    preHandler: [fastify.authenticate],
  },
  async (request, reply) => {
    try {
      await deleteUserAccount(request.user.sub);

      reply.clearCookie("quiz_token", authCookieOptions);

      return reply.code(200).send({
        message: "Conta excluída com sucesso.",
      });
    } catch (error) {
      request.log.error(error);

      return reply.code(500).send({
        message: "Não foi possível excluir sua conta.",
      });
    }
  }
);

};



export default authRoutes;
