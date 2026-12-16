
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../lib/prisma.js";

const startAttemptSchema = z.object({
  mode: z.enum(["TRAINING", "TEST"]),
});

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

const attemptsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post(
    "/grades/:gradeCode/subjects/:subjectCode/attempts",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { gradeCode, subjectCode } = request.params as {
        gradeCode: string;
        subjectCode: string;
      };

      const bodyValidation = startAttemptSchema.safeParse(request.body);

      if (!bodyValidation.success) {
        return reply.code(400).send({
          message: "Modo de atividade inválido.",
        });
      }

      const { mode } = bodyValidation.data;
      const userId = request.user.sub;

      // Verifica se a matéria pertence ao ano escolar informado.
      const gradeSubject = await prisma.gradeSubject.findFirst({
        where: {
          grade: {
            code: gradeCode,
          },
          subject: {
            code: subjectCode,
          },
        },
        select: {
          id: true,
          gradeId: true,
          subjectId: true,
        },
      });

      if (!gradeSubject) {
        return reply.code(404).send({
          message: "Matéria não encontrada para este ano escolar.",
        });
      }

      // Busca as questões ativas daquela associação entre ano e matéria.
      const questions = await prisma.question.findMany({
        where: {
          gradeSubjectId: gradeSubject.id,
          isActive: true,
        },
        select: {
          id: true,
          statement: true,
          explanation: true,
          referenceUrl: true,
          difficulty: true,
          timeLimitSeconds: true,
          options: {
            select: {
              id: true,
              text: true,
              isCorrect: true,
            },
          },
        },
      });

      // Considera válidas somente questões com cinco alternativas
      // e exatamente uma resposta correta.
      const validQuestions = questions.filter((question) => {
        const correctOptions = question.options.filter(
          (option) => option.isCorrect
        );

        return (
          question.options.length === 5 &&
          correctOptions.length === 1
        );
      });

      if (validQuestions.length < 15) {
        return reply.code(409).send({
          message:
            "Ainda não há questões suficientes para iniciar a atividade. São necessárias pelo menos 15 questões válidas nesta matéria e neste ano escolar.",
          availableQuestions: validQuestions.length,
          requiredQuestions: 15,
        });
      }

      // Escolhe aleatoriamente entre 15 e 20 questões.
      const maximumQuestions = Math.min(20, validQuestions.length);

      const questionCount =
        Math.floor(Math.random() * (maximumQuestions - 15 + 1)) + 15;

      const selectedQuestions = shuffleArray(validQuestions).slice(
        0,
        questionCount
      );

      // Cria a tentativa e salva os registros necessários em uma transação.
      const attempt = await prisma.attempt.create({
        data: {
          userId,
          gradeId: gradeSubject.gradeId,
          subjectId: gradeSubject.subjectId,
          mode,
          totalQuestions: selectedQuestions.length,

          questions: {
            create: selectedQuestions.map((question, index) => {
              const shuffledOptions = shuffleArray(question.options);

              return {
                questionId: question.id,
                displayOrder: index + 1,
                questionTextSnapshot: question.statement,
                explanationSnapshot: question.explanation,
                referenceUrlSnapshot: question.referenceUrl,
                difficultySnapshot: question.difficulty,
                timeLimitSeconds: question.timeLimitSeconds,

                // O cronômetro ainda não começa.
                startedAt: null,

                options: {
                  create: shuffledOptions.map((option, optionIndex) => ({
                    answerOptionId: option.id,
                    optionTextSnapshot: option.text,
                    isCorrectSnapshot: option.isCorrect,
                    displayOrder: optionIndex + 1,
                  })),
                },
              };
            }),
          },
        },

        select: {
          id: true,
          mode: true,
          status: true,
          totalQuestions: true,
          startedAt: true,

          questions: {
            select: {
              id: true,
              displayOrder: true,
            },
            orderBy: {
              displayOrder: "asc",
            },
          },
        },
      });

      return reply.code(201).send({
        message: "Atividade criada com sucesso.",
        attempt,
      });
    }
  );
};

export default attemptsRoutes;
