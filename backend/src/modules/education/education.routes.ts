
import type { FastifyPluginAsync } from "fastify";

import { prisma } from "../../lib/prisma.js";

const educationRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/grades/:gradeCode/subjects",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { gradeCode } = request.params as {
        gradeCode: string;
      };

      const grade = await prisma.grade.findUnique({
        where: {
          code: gradeCode,
        },
        select: {
          id: true,
          name: true,
          code: true,
          stage: {
            select: {
              name: true,
              code: true,
            },
          },
          subjects: {
            select: {
              subject: {
                select: {
                  id: true,
                  name: true,
                  code: true,
                },
              },
            },
            orderBy: {
              subject: {
                name: "asc",
              },
            },
          },
        },
      });

      if (!grade) {
        return reply.code(404).send({
          message: "Ano escolar não encontrado.",
        });
      }

      return {
        grade: {
          id: grade.id,
          name: grade.name,
          code: grade.code,
          stage: grade.stage,
        },
        subjects: grade.subjects.map((item) => item.subject),
      };
    }
  );

  fastify.get(
    "/grades/:gradeCode/subjects/:subjectCode",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { gradeCode, subjectCode } = request.params as {
        gradeCode: string;
        subjectCode: string;
      };

      const grade = await prisma.grade.findUnique({
        where: {
          code: gradeCode,
        },
        select: {
          id: true,
          name: true,
          code: true,
          stage: {
            select: {
              name: true,
              code: true,
            },
          },
          subjects: {
            where: {
              subject: {
                code: subjectCode,
              },
            },
            select: {
              subject: {
                select: {
                  id: true,
                  name: true,
                  code: true,
                },
              },
            },
          },
        },
      });

      if (!grade || grade.subjects.length === 0) {
        return reply.code(404).send({
          message: "Matéria não encontrada para este ano escolar.",
        });
      }

      return {
        grade: {
          id: grade.id,
          name: grade.name,
          code: grade.code,
          stage: grade.stage,
        },
        subject: grade.subjects[0].subject,
      };
    }
  );
};

export default educationRoutes;
