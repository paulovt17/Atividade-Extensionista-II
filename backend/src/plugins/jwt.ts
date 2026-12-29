
import "dotenv/config";
import fp from "fastify-plugin";
import jwt from "@fastify/jwt";
import type { FastifyPluginAsync } from "fastify";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("A variável de ambiente JWT_SECRET não foi definida.");
}

const jwtPlugin: FastifyPluginAsync = async (fastify) => {
  await fastify.register(jwt, {
    secret,
    cookie: {
      cookieName: "quiz_token",
      signed: false
    }
  });
};

export default fp(jwtPlugin);
