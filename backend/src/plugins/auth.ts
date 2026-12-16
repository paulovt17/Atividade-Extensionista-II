
import fp from "fastify-plugin";
import type {
  FastifyPluginAsync,
  FastifyInstance,
  FastifyRequest,
  FastifyReply
} from "fastify";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void>;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      sub: string;
    };

    user: {
      sub: string;
    };
  }
}

const authPlugin: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.decorate("authenticate", async function (request, reply) {
    try {
      await request.jwtVerify();
    } catch {
      return reply.code(401).send({
        message: "Você precisa estar autenticado para acessar este recurso."
      });
    }
  });
};

export default fp(authPlugin);
