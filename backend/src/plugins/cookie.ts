
import fp from "fastify-plugin";
import cookie from "@fastify/cookie";
import type { FastifyPluginAsync } from "fastify";

const cookiePlugin: FastifyPluginAsync = async (fastify) => {
  await fastify.register(cookie);
};

export default fp(cookiePlugin);
