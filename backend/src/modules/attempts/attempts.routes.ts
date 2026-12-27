
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../lib/prisma.js";
import { checkAttemptAchievements } from "./achievements.service.js";

const startAttemptSchema = z.object({
  mode: z.enum(["TRAINING", "TEST"]),
});

const submitAnswerSchema = z.object({
  selectedOptionId: z.string().min(1, "Selecione uma alternativa."),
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
    "/grades/:gradeCode/general-test/attempts",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { gradeCode } = request.params as {
        gradeCode: string;
      };

      const userId = request.user.sub;

      // Localiza o ano ou série.
      const grade = await prisma.grade.findUnique({
        where: {
          code: gradeCode,
        },
        select: {
          id: true,
          name: true,
        },
      });

      if (!grade) {
        return reply.code(404).send({
          message: "Ano ou série não encontrado.",
        });
      }

      // Busca todas as matérias cadastradas para esse ano ou série.
      const gradeSubjects = await prisma.gradeSubject.findMany({
        where: {
          gradeId: grade.id,
        },
        select: {
          id: true,
          subjectId: true,
          subject: {
            select: {
              name: true,
              code: true,
            },
          },
          questions: {
            where: {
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
          },
        },
      });

      // A quantidade de matérias determina a distribuição das 30 questões.
      const subjectCount = gradeSubjects.length;

      const questionsPerSubject =
        subjectCount === 3 ? 10 :
        subjectCount === 5 ? 6 :
        subjectCount === 10 ? 3 :
        0;

      if (questionsPerSubject === 0) {
        return reply.code(409).send({
          message:
            "A quantidade de matérias cadastradas não corresponde à configuração do Teste Final.",
          availableSubjects: subjectCount,
          expectedSubjects: [3, 5, 10],
        });
      }

      // Seleciona questões válidas de cada matéria.
      const selectedQuestions: Array<{
        question: (typeof gradeSubjects)[number]["questions"][number];
        subjectId: string;
        subjectName: string;
      }> = [];

      const insufficientSubjects: Array<{
        subject: string;
        availableQuestions: number;
        requiredQuestions: number;
      }> = [];

      for (const gradeSubject of gradeSubjects) {
        const validQuestions = gradeSubject.questions.filter((question) => {
          const correctOptions = question.options.filter(
            (option) => option.isCorrect
          );

          return (
            question.options.length === 5 &&
            correctOptions.length === 1
          );
        });

        if (validQuestions.length < questionsPerSubject) {
          insufficientSubjects.push({
            subject: gradeSubject.subject.name,
            availableQuestions: validQuestions.length,
            requiredQuestions: questionsPerSubject,
          });

          continue;
        }

        const subjectQuestions = shuffleArray(validQuestions).slice(
          0,
          questionsPerSubject
        );

        for (const question of subjectQuestions) {
          selectedQuestions.push({
            question,
            subjectId: gradeSubject.subjectId,
            subjectName: gradeSubject.subject.name,
          });
        }
      }

      if (insufficientSubjects.length > 0) {
        return reply.code(409).send({
          message:
            "Não há questões suficientes em todas as matérias para iniciar o Teste Final.",
          insufficientSubjects,
        });
      }

      // Embaralha a ordem geral das 30 questões.
      const shuffledQuestions = shuffleArray(selectedQuestions);

      // Cria uma única tentativa com todas as matérias.
      const attempt = await prisma.attempt.create({
        data: {
          userId,
          gradeId: grade.id,
          subjectId: null,
          mode: "GENERAL_TEST",
          totalQuestions: 30,

          questions: {
            create: shuffledQuestions.map((item, index) => {
              const question = item.question;
              const shuffledOptions = shuffleArray(question.options);

              return {
                questionId: question.id,
                displayOrder: index + 1,
                questionTextSnapshot: question.statement,
                explanationSnapshot: question.explanation,
                referenceUrlSnapshot: question.referenceUrl,
                difficultySnapshot: question.difficulty,
                timeLimitSeconds: question.timeLimitSeconds,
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
        message: "Teste Final criado com sucesso.",
        attempt,
      });
    }
  );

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

  fastify.get(
    "/attempts/:attemptId/questions/:attemptQuestionId",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId, attemptQuestionId } = request.params as {
        attemptId: string;
        attemptQuestionId: string;
      };

      const userId = request.user.sub;

      // Verifica se a tentativa pertence ao usuário autenticado.
      const attempt = await prisma.attempt.findFirst({
        where: {
          id: attemptId,
          userId,
        },
        select: {
          id: true,
          mode: true,
          status: true,
        },
      });

      if (!attempt) {
        return reply.code(404).send({
          message: "Atividade não encontrada.",
        });
      }

      if (attempt.status !== "IN_PROGRESS") {
        return reply.code(409).send({
          message: "Esta atividade não está mais em andamento.",
        });
      }

      // Verifica se a questão pertence à tentativa.
      let attemptQuestion = await prisma.attemptQuestion.findFirst({
        where: {
          id: attemptQuestionId,
          attemptId: attempt.id,
        },
        select: {
          id: true,
          displayOrder: true,
          questionTextSnapshot: true,
          explanationSnapshot: true,
          referenceUrlSnapshot: true,
          difficultySnapshot: true,
          timeLimitSeconds: true,
          startedAt: true,
          answeredAt: true,
          timeSpentSeconds: true,
          options: {
            select: {
              id: true,
              answerOptionId: true,
              optionTextSnapshot: true,
              isCorrectSnapshot: true,
              displayOrder: true,
            },
            orderBy: {
              displayOrder: "asc",
            },
          },
          answer: {
            select: {
              selectedOptionId: true,
              isCorrect: true,
            },
          },
        },
      });

      if (!attemptQuestion) {
        return reply.code(404).send({
          message: "Questão não encontrada nesta atividade.",
        });
      }
      // No Teste, só permite abrir a primeira questão ainda não resolvida.
      if (attempt.mode !== "TRAINING") {
        const previousQuestions = await prisma.attemptQuestion.findMany({
          where: {
            attemptId: attempt.id,
            displayOrder: {
              lt: attemptQuestion.displayOrder,
            },
          },
          select: {
            startedAt: true,
            timeLimitSeconds: true,
            answer: {
              select: {
                id: true,
              },
            },
          },
        });

        const now = Date.now();

        const hasUnresolvedPreviousQuestion = previousQuestions.some(
          (question) => {
            if (question.answer) return false;

            if (!question.startedAt) return true;

            const deadline =
              question.startedAt.getTime() +
              question.timeLimitSeconds * 1000;

            return now < deadline;
          }
        );

        if (hasUnresolvedPreviousQuestion) {
          return reply.code(409).send({
            message:
              "Conclua ou aguarde o tempo da questão atual antes de avançar.",
          });
        }
      }

      // No Teste, o cronômetro começa somente na primeira abertura.
      if (attempt.mode !== "TRAINING" && !attemptQuestion.startedAt) {
        await prisma.attemptQuestion.updateMany({
          where: {
            id: attemptQuestion.id,
            startedAt: null,
          },
          data: {
            startedAt: new Date(),
          },
        });

        // Busca novamente para obter o horário oficial do servidor.
        attemptQuestion = await prisma.attemptQuestion.findUnique({
          where: {
            id: attemptQuestion.id,
          },
          select: {
            id: true,
            displayOrder: true,
            questionTextSnapshot: true,
            explanationSnapshot: true,
            referenceUrlSnapshot: true,
            difficultySnapshot: true,
            timeLimitSeconds: true,
            startedAt: true,
            answeredAt: true,
            timeSpentSeconds: true,
            options: {
              select: {
                id: true,
                answerOptionId: true,
                optionTextSnapshot: true,
                isCorrectSnapshot: true,
                displayOrder: true,
              },
              orderBy: {
                displayOrder: "asc",
              },
            },
            answer: {
              select: {
                selectedOptionId: true,
                isCorrect: true,
              },
            },
          },
        });

        if (!attemptQuestion) {
          return reply.code(404).send({
            message: "Questão não encontrada.",
          });
        }
      }

      // Identifica a alternativa anteriormente selecionada,
      // sem expor informações sobre a resposta correta.
      const selectedOption = attemptQuestion.options.find(
        (option) =>
          option.answerOptionId ===
          attemptQuestion.answer?.selectedOptionId
      );

      const options = attemptQuestion.options.map((option) => ({
        id: option.id,
        text: option.optionTextSnapshot,
        displayOrder: option.displayOrder,
      }));

      // Resposta para o modo Treino.
      if (attempt.mode === "TRAINING") {
        if (attemptQuestion.answer) {
          const correctOption = attemptQuestion.options.find(
            (option) => option.isCorrectSnapshot
          );

          return {
            question: {
              id: attemptQuestion.id,
              displayOrder: attemptQuestion.displayOrder,
              statement: attemptQuestion.questionTextSnapshot,
              difficulty: attemptQuestion.difficultySnapshot,
              status: "CORRECTED",
              options,
              selectedOptionId: selectedOption?.id ?? null,
              correction: {
                isCorrect: attemptQuestion.answer.isCorrect,
                correctOption: correctOption
                  ? {
                      id: correctOption.id,
                      text: correctOption.optionTextSnapshot,
                    }
                  : null,
                explanation: attemptQuestion.explanationSnapshot,
                referenceUrl: attemptQuestion.referenceUrlSnapshot,
              },
            },
          };
        }

        return {
          question: {
            id: attemptQuestion.id,
            displayOrder: attemptQuestion.displayOrder,
            statement: attemptQuestion.questionTextSnapshot,
            difficulty: attemptQuestion.difficultySnapshot,
            status: "PENDING",
            options,
            selectedOptionId: null,
            correction: null,
          },
        };
      }

      // A partir daqui, estamos tratando o modo Teste.
      if (!attemptQuestion.startedAt) {
        return reply.code(500).send({
          message: "Não foi possível iniciar o cronômetro da questão.",
        });
      }

      const now = Date.now();

      const startedAt = attemptQuestion.startedAt.getTime();

      const deadlineAt =
        startedAt + attemptQuestion.timeLimitSeconds * 1000;

      const remainingSeconds = Math.max(
        0,
        Math.ceil((deadlineAt - now) / 1000)
      );

      const isExpired =
        !attemptQuestion.answer && now >= deadlineAt;

      let status: "IN_PROGRESS" | "ANSWERED" | "EXPIRED";

      if (attemptQuestion.answer) {
        status = "ANSWERED";
      } else if (isExpired) {
        status = "EXPIRED";
      } else {
        status = "IN_PROGRESS";
      }

      return {
        question: {
          id: attemptQuestion.id,
          displayOrder: attemptQuestion.displayOrder,
          statement: attemptQuestion.questionTextSnapshot,
          difficulty: attemptQuestion.difficultySnapshot,
          status,
          options,
          selectedOptionId: selectedOption?.id ?? null,
          timer: {
            timeLimitSeconds: attemptQuestion.timeLimitSeconds,
            startedAt: attemptQuestion.startedAt,
            deadlineAt: new Date(deadlineAt),
            remainingSeconds,
          },
        },
      };
    }
  );

  fastify.post(
    "/attempts/:attemptId/questions/:attemptQuestionId/answer",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId, attemptQuestionId } = request.params as {
        attemptId: string;
        attemptQuestionId: string;
      };

      const bodyValidation = submitAnswerSchema.safeParse(request.body);

      if (!bodyValidation.success) {
        return reply.code(400).send({
          message: "Selecione uma alternativa válida.",
        });
      }

      const { selectedOptionId } = bodyValidation.data;
      const userId = request.user.sub;

      // Verifica a tentativa e sua propriedade.
      const attempt = await prisma.attempt.findFirst({
        where: {
          id: attemptId,
          userId,
        },
        select: {
          id: true,
          mode: true,
          status: true,
        },
      });

      if (!attempt) {
        return reply.code(404).send({
          message: "Atividade não encontrada.",
        });
      }

      if (attempt.status !== "IN_PROGRESS") {
        return reply.code(409).send({
          message: "Esta atividade não está mais em andamento.",
        });
      }

      // Busca a questão dentro da tentativa.
      const attemptQuestion = await prisma.attemptQuestion.findFirst({
        where: {
          id: attemptQuestionId,
          attemptId: attempt.id,
        },
        select: {
          id: true,
          displayOrder: true,
          explanationSnapshot: true,
          referenceUrlSnapshot: true,
          timeLimitSeconds: true,
          startedAt: true,
          answeredAt: true,
          options: {
            select: {
              id: true,
              answerOptionId: true,
              optionTextSnapshot: true,
              isCorrectSnapshot: true,
              displayOrder: true,
            },
          },
          answer: {
            select: {
              id: true,
            },
          },
        },
      });

      if (!attemptQuestion) {
        return reply.code(404).send({
          message: "Questão não encontrada nesta atividade.",
        });
      }
      // No Teste, impede responder uma questão fora da sequência.
      if (attempt.mode !== "TRAINING") {
        const previousQuestions = await prisma.attemptQuestion.findMany({
          where: {
            attemptId: attempt.id,
            displayOrder: {
              lt: attemptQuestion.displayOrder,
            },
          },
          select: {
            startedAt: true,
            timeLimitSeconds: true,
            answer: {
              select: {
                id: true,
              },
            },
          },
        });

        const nowMilliseconds = Date.now();

        const hasUnresolvedPreviousQuestion = previousQuestions.some(
          (question) => {
            if (question.answer) return false;

            if (!question.startedAt) return true;

            const deadline =
              question.startedAt.getTime() +
              question.timeLimitSeconds * 1000;

            return nowMilliseconds < deadline;
          }
        );

        if (hasUnresolvedPreviousQuestion) {
          return reply.code(409).send({
            message:
              "Você precisa concluir a questão anterior antes de responder esta.",
          });
        }
      }

      if (attemptQuestion.answer || attemptQuestion.answeredAt) {
        return reply.code(409).send({
          message: "Esta questão já foi respondida e não pode ser alterada.",
        });
      }

      // O ID recebido é o ID da alternativa da tentativa,
      // não o ID original da alternativa.
      const selectedOption = attemptQuestion.options.find(
        (option) => option.id === selectedOptionId
      );

      if (!selectedOption) {
        return reply.code(400).send({
          message: "A alternativa selecionada não pertence a esta questão.",
        });
      }

      const now = new Date();

      let timeSpentSeconds: number | null = null;

      // Validação do cronômetro exclusivamente no Teste.
      if (attempt.mode !== "TRAINING") {
        if (!attemptQuestion.startedAt) {
          return reply.code(409).send({
            message: "Abra a questão antes de enviar sua resposta.",
          });
        }

        const elapsedMilliseconds =
          now.getTime() - attemptQuestion.startedAt.getTime();

        const deadlineMilliseconds =
          attemptQuestion.timeLimitSeconds * 1000;

        if (elapsedMilliseconds >= deadlineMilliseconds) {
          return reply.code(409).send({
            message: "O tempo desta questão acabou. A resposta não foi registrada.",
            status: "EXPIRED",
          });
        }

        timeSpentSeconds = Math.floor(elapsedMilliseconds / 1000);
      }

      const isCorrect = selectedOption.isCorrectSnapshot;

      try {
        await prisma.$transaction(async (transaction) => {
          // Bloqueia respostas duplicadas, inclusive em requisições simultâneas.
          const updateResult = await transaction.attemptQuestion.updateMany({
            where: {
              id: attemptQuestion.id,
              attemptId: attempt.id,
              answeredAt: null,
            },
            data: {
              answeredAt: now,
              timeSpentSeconds,
            },
          });

          if (updateResult.count !== 1) {
            throw new Error("QUESTION_ALREADY_ANSWERED");
          }

          await transaction.attemptAnswer.create({
            data: {
              attemptQuestionId: attemptQuestion.id,
              selectedOptionId: selectedOption.answerOptionId,
              selectedOptionTextSnapshot: selectedOption.optionTextSnapshot,
              isCorrect,
              answeredAt: now,
            },
          });
        });
      } catch (error) {
        if (
          error instanceof Error &&
          error.message === "QUESTION_ALREADY_ANSWERED"
        ) {
          return reply.code(409).send({
            message: "Esta questão já foi respondida e não pode ser alterada.",
          });
        }

        throw error;
      }

      // No Teste, não revelamos a correção.
      if (attempt.mode !== "TRAINING") {
        return reply.code(200).send({
          message: "Resposta registrada com sucesso.",
          status: "ANSWERED",
        });
      }

      // No Treino, liberamos a correção e a explicação.
      const correctOption = attemptQuestion.options.find(
        (option) => option.isCorrectSnapshot
      );

      return reply.code(200).send({
        message: "Resposta corrigida com sucesso.",
        status: "CORRECTED",
        correction: {
          isCorrect,
          correctOption: correctOption
            ? {
                id: correctOption.id,
                text: correctOption.optionTextSnapshot,
              }
            : null,
          explanation: attemptQuestion.explanationSnapshot,
          referenceUrl: attemptQuestion.referenceUrlSnapshot,
        },
      });
    }
  );

  fastify.post(
    "/attempts/:attemptId/finish",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId } = request.params as {
        attemptId: string;
      };

      const userId = request.user.sub;

      const result = await prisma.$transaction(async (transaction) => {
        // Verifica se a atividade pertence ao usuário.
        const attempt = await transaction.attempt.findFirst({
          where: {
            id: attemptId,
            userId,
          },
          select: {
            id: true,
            mode: true,
            status: true,
            totalQuestions: true,
            startedAt: true,
          },
        });

        if (!attempt) {
          return {
            error: "NOT_FOUND" as const,
          };
        }

        if (attempt.status !== "IN_PROGRESS") {
          return {
            error: "ALREADY_FINISHED" as const,
          };
        }

        // No Teste, todas as questões precisam estar respondidas ou expiradas.
        if (attempt.mode !== "TRAINING") {
          const questionsToCheck =
            await transaction.attemptQuestion.findMany({
              where: {
                attemptId: attempt.id,
              },
              select: {
                startedAt: true,
                timeLimitSeconds: true,
                answer: {
                  select: {
                    id: true,
                  },
                },
              },
            });

          const now = Date.now();

          const hasUnresolvedQuestions =
            questionsToCheck.length !== attempt.totalQuestions ||
            questionsToCheck.some((question) => {
              if (question.answer) return false;

              if (!question.startedAt) return true;

              const deadline =
                question.startedAt.getTime() +
                question.timeLimitSeconds * 1000;

              return now < deadline;
            });

          if (hasUnresolvedQuestions) {
            return {
              error: "QUESTIONS_PENDING" as const,
            };
          }
        }

        const completedAt = new Date();

        // Impede que a atividade seja finalizada mais de uma vez.
        const updateResult = await transaction.attempt.updateMany({
          where: {
            id: attempt.id,
            userId,
            status: "IN_PROGRESS",
          },
          data: {
            status: "COMPLETED",
            completedAt,
            durationSeconds: Math.floor(
              (completedAt.getTime() - attempt.startedAt.getTime()) / 1000
            ),
          },
        });

        if (updateResult.count !== 1) {
          return {
            error: "ALREADY_FINISHED" as const,
          };
        }

        // Busca as respostas efetivamente registradas.
        const questions = await transaction.attemptQuestion.findMany({
          where: {
            attemptId: attempt.id,
          },
          select: {
            answer: {
              select: {
                isCorrect: true,
              },
            },
            timeSpentSeconds: true,
          },
        });

        const correctAnswers = questions.filter(
          (question) => question.answer?.isCorrect === true
        ).length;

        // Questões não respondidas permanecem no total
        // e, portanto, não contam como acertos.
        const scorePercentage =
          attempt.totalQuestions > 0
            ? Number(
                (
                  (correctAnswers / attempt.totalQuestions) *
                  100
                ).toFixed(2)
              )
            : 0;

        // O tempo médio só é calculado no modo Teste.
        const answeredTimes = questions
          .filter(
            (question) =>
              question.answer !== null &&
              question.timeSpentSeconds !== null
          )
          .map((question) => question.timeSpentSeconds as number);

        const answeredQuestions = questions.filter(
            (question) => question.answer !== null
        ).length;

        const averageTimeSeconds =
          attempt.mode !== "TRAINING" && answeredTimes.length > 0
            ? Number(
                (
                  answeredTimes.reduce((total, time) => total + time, 0) /
                  answeredTimes.length
                ).toFixed(2)
              )
            : null;

        // Salva o resultado definitivo.
        await transaction.attempt.update({
          where: {
            id: attempt.id,
          },
          data: {
            correctAnswers,
            scorePercentage,
            averageTimeSeconds,
          },
        });

        return {
          error: null,
          data: {
            attemptId: attempt.id,
            mode: attempt.mode,
            status: "COMPLETED",
            totalQuestions: attempt.totalQuestions,
            answeredQuestions,
            correctAnswers,
            incorrectAnswers: questions.filter(
              (question) => question.answer?.isCorrect === false
            ).length,
            unansweredQuestions:
                attempt.totalQuestions - answeredQuestions,
            scorePercentage,
            averageTimeSeconds,
            completedAt,
          },
        };
      });

      if (result.error === "NOT_FOUND") {
        return reply.code(404).send({
          message: "Atividade não encontrada.",
        });
      }

      if (result.error === "ALREADY_FINISHED") {
        return reply.code(409).send({
          message: "Esta atividade já foi finalizada.",
        });
      }

      if (result.data?.mode && result.data.mode !== "GENERAL_TEST") {
        await checkAttemptAchievements(attemptId, userId);
      }

      return reply.code(200).send({
        message: "Atividade finalizada com sucesso.",
        result: result.data,
      });
    }
  );

  fastify.get(
    "/attempts/:attemptId",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId } = request.params as {
        attemptId: string;
      };

      const userId = request.user.sub;

      const attempt = await prisma.attempt.findFirst({
        where: {
          id: attemptId,
          userId,
        },
        select: {
          id: true,
          mode: true,
          status: true,
          totalQuestions: true,
          correctAnswers: true,
          scorePercentage: true,
          averageTimeSeconds: true,
          startedAt: true,
          completedAt: true,
          questions: {
            select: {
              id: true,
              displayOrder: true,
              startedAt: true,
              answeredAt: true,
              timeLimitSeconds: true,
              answer: {
                select: {
                  id: true,
                },
              },
            },
            orderBy: {
              displayOrder: "asc",
            },
          },
        },
      });

      if (!attempt) {
        return reply.code(404).send({
          message: "Atividade não encontrada.",
        });
      }

      const now = Date.now();

      const questions = attempt.questions.map((question) => {
        let questionStatus:
          | "PENDING"
          | "IN_PROGRESS"
          | "ANSWERED"
          | "CORRECTED"
          | "EXPIRED";

        if (question.answer) {
          questionStatus =
            attempt.mode === "TRAINING" ? "CORRECTED" : "ANSWERED";
        } else if (
          attempt.mode !== "TRAINING" &&
          question.startedAt &&
          now >=
            question.startedAt.getTime() +
              question.timeLimitSeconds * 1000
        ) {
          questionStatus = "EXPIRED";
        } else if (question.startedAt && attempt.mode !== "TRAINING") {
          questionStatus = "IN_PROGRESS";
        } else {
          questionStatus = "PENDING";
        }

        return {
          id: question.id,
          number: question.displayOrder,
          status: questionStatus,
        };
      });

      const answeredQuestions = attempt.questions.filter(
        (question) => question.answer !== null
      ).length;

      const expiredQuestions = questions.filter(
        (question) => question.status === "EXPIRED"
      ).length;

      return {
        attempt: {
          id: attempt.id,
          mode: attempt.mode,
          status: attempt.status,
          totalQuestions: attempt.totalQuestions,
          answeredQuestions,
          pendingQuestions:
            attempt.totalQuestions - answeredQuestions - expiredQuestions,
          expiredQuestions,
          correctAnswers:
            attempt.status === "COMPLETED"
              ? attempt.correctAnswers
              : null,
          scorePercentage:
            attempt.status === "COMPLETED"
              ? attempt.scorePercentage
              : null,
          averageTimeSeconds:
            attempt.status === "COMPLETED"
              ? attempt.averageTimeSeconds
              : null,
          startedAt: attempt.startedAt,
          completedAt: attempt.completedAt,
        },
        questions,
      };
    }
  );


  fastify.get(
    "/attempts/:attemptId/result",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId } = request.params as {
        attemptId: string;
      };

      const userId = request.user.sub;

      const attempt = await prisma.attempt.findFirst({
        where: {
          id: attemptId,
          userId,
        },
        select: {
          id: true,
          mode: true,
          status: true,
          totalQuestions: true,
          correctAnswers: true,
          scorePercentage: true,
          averageTimeSeconds: true,
          durationSeconds: true,
          startedAt: true,
          completedAt: true,
          grade: {
            select: {
              name: true,
              code: true,
            },
          },
          subject: {
            select: {
              name: true,
              code: true,
            },
          },
          questions: {
            select: {
              id: true,
              displayOrder: true,

              question: {
                select: {
                  gradeSubject: {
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
              },

              questionTextSnapshot: true,
              explanationSnapshot: true,
              referenceUrlSnapshot: true,
              answer: {
                select: {
                  isCorrect: true,
                  selectedOptionId: true,
                  selectedOptionTextSnapshot: true,
                },
              },
              options: {
                select: {
                  answerOptionId: true,
                  optionTextSnapshot: true,
                  isCorrectSnapshot: true,
                  displayOrder: true,
                },
                orderBy: {
                  displayOrder: "asc",
                },
              },
            },
            orderBy: {
              displayOrder: "asc",
            },
          },
        },
      });

      if (!attempt) {
        return reply.code(404).send({
          message: "Atividade não encontrada.",
        });
      }

      if (attempt.status !== "COMPLETED") {
        return reply.code(409).send({
          message: "O resultado estará disponível após a finalização da atividade.",
        });
      }

      const answeredQuestions = attempt.questions.filter(
        (question) => question.answer !== null
      ).length;

      const result = {
        id: attempt.id,
        mode: attempt.mode,
        status: attempt.status,
        grade: attempt.grade,
        subject: attempt.subject,
        totalQuestions: attempt.totalQuestions,
        answeredQuestions,
        unansweredQuestions:
          attempt.totalQuestions - answeredQuestions,
        correctAnswers: attempt.correctAnswers,
        incorrectAnswers:
          answeredQuestions - attempt.correctAnswers,
        scorePercentage: attempt.scorePercentage,
        averageTimeSeconds: attempt.averageTimeSeconds,
        durationSeconds: attempt.durationSeconds,
        startedAt: attempt.startedAt,
        completedAt: attempt.completedAt,
      };

      // No Teste Final, também apresentamos o desempenho por matéria.
      if (attempt.mode === "GENERAL_TEST") {
        const subjectsMap = new Map<
          string,
          {
            id: string;
            name: string;
            code: string;
            totalQuestions: number;
            answeredQuestions: number;
            correctAnswers: number;
          }
        >();

        for (const question of attempt.questions) {
          const subject = question.question.gradeSubject.subject;

          let subjectResult = subjectsMap.get(subject.id);

          if (!subjectResult) {
            subjectResult = {
              id: subject.id,
              name: subject.name,
              code: subject.code,
              totalQuestions: 0,
              answeredQuestions: 0,
              correctAnswers: 0,
            };

            subjectsMap.set(subject.id, subjectResult);
          }

          subjectResult.totalQuestions++;

          if (question.answer) {
            subjectResult.answeredQuestions++;

            if (question.answer.isCorrect) {
              subjectResult.correctAnswers++;
            }
          }
        }

        const subjects = Array.from(subjectsMap.values())
          .map((subject) => {
            const incorrectAnswers =
              subject.answeredQuestions - subject.correctAnswers;

            return {
              ...subject,
              incorrectAnswers,
              unansweredQuestions:
                subject.totalQuestions - subject.answeredQuestions,
              scorePercentage:
                subject.totalQuestions > 0
                  ? Number(
                      (
                        (subject.correctAnswers / subject.totalQuestions) *
                        100
                      ).toFixed(2)
                    )
                  : 0,
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

        return {
          result,
          subjects,
        };
      }

      // No Teste, o resultado contém somente os indicadores gerais.
      // Não revelamos as respostas corretas nem as explicações.
      if (attempt.mode !== "TRAINING") {
        return {
          result,
        };
      }

      // No Treino, o aluno pode revisar as respostas e explicações.
      const trainingReview = attempt.questions.map((question) => {
        const correctOption = question.options.find(
          (option) => option.isCorrectSnapshot
        );

        const selectedOption = question.options.find(
          (option) =>
            option.answerOptionId ===
            question.answer?.selectedOptionId
        );

        return {
          id: question.id,
          number: question.displayOrder,
          statement: question.questionTextSnapshot,
          status: question.answer ? "CORRECTED" : "UNANSWERED",
          selectedOption: selectedOption
            ? {
                text: selectedOption.optionTextSnapshot,
              }
            : null,
          isCorrect: question.answer?.isCorrect ?? false,
          correctOption: correctOption
            ? {
                text: correctOption.optionTextSnapshot,
              }
            : null,
          explanation: question.explanationSnapshot,
          referenceUrl: question.referenceUrlSnapshot,
        };
      });

      return {
        result,
        questions: trainingReview,
      };
    }
  );


  fastify.get(
    "/attempts",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const querySchema = z.object({
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(10),
      });

      const queryValidation = querySchema.safeParse(request.query);

      if (!queryValidation.success) {
        return reply.code(400).send({
          message: "Parâmetros de paginação inválidos.",
        });
      }

      const { page, limit } = queryValidation.data;
      const userId = request.user.sub;

      const where = {
        userId,
        status: "COMPLETED" as const,
      };

      const [attempts, total] = await prisma.$transaction([
        prisma.attempt.findMany({
          where,
          select: {
            id: true,
            mode: true,
            status: true,
            totalQuestions: true,
            correctAnswers: true,
            scorePercentage: true,
            averageTimeSeconds: true,
            startedAt: true,
            completedAt: true,
            grade: {
              select: {
                name: true,
                code: true,
              },
            },
            subject: {
              select: {
                name: true,
                code: true,
              },
            },
          },
          orderBy: {
            startedAt: "desc",
          },
          skip: (page - 1) * limit,
          take: limit,
        }),

        prisma.attempt.count({
          where,
        }),
      ]);

      return {
        attempts,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    }
  );

  fastify.delete(
    "/attempts/:attemptId",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const { attemptId } = request.params as {
        attemptId: string;
      };

      const userId = request.user.sub;

      const result = await prisma.attempt.deleteMany({
        where: {
          id: attemptId,
          userId,
          status: "COMPLETED",
        },
      });

      if (result.count === 0) {
        return reply.code(404).send({
          message: "Atividade não encontrada ou não pode ser excluída.",
        });
      }

      return reply.code(200).send({
        message: "Atividade excluída do histórico com sucesso.",
      });
    }
  );
 

  fastify.get(
    "/achievements",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const userId = request.user.sub;

      const [subjectAchievements, gradeBadges] = await Promise.all([
        prisma.userAchievement.findMany({
          where: { userId },
          include: {
            achievement: {
              include: {
                gradeSubject: {
                  include: {
                    grade: {
                      include: {
                        stage: true,
                      },
                    },
                    subject: true,
                  },
                },
              },
            },
          },
          orderBy: {
            achievedAt: "desc",
          },
        }),

        prisma.userGradeBadge.findMany({
          where: { userId },
          include: {
            gradeBadge: {
              include: {
                grade: {
                  include: {
                    stage: true,
                  },
                },
              },
            },
          },
          orderBy: {
            achievedAt: "desc",
          },
        }),
      ]);

      return reply.send({
        subjectAchievements: subjectAchievements.map((item) => ({
          id: item.achievement.id,
          name: item.achievement.name,
          description: item.achievement.description,
          achievedAt: item.achievedAt,
          grade: item.achievement.gradeSubject.grade.name,
          gradeCode: item.achievement.gradeSubject.grade.code,
          stage: item.achievement.gradeSubject.grade.stage.name,
          subject: item.achievement.gradeSubject.subject.name,
          threshold: item.achievement.threshold,
        })),

        gradeBadges: gradeBadges.map((item) => ({
          id: item.gradeBadge.id,
          name: item.gradeBadge.name,
          description: item.gradeBadge.description,
          achievedAt: item.achievedAt,
          grade: item.gradeBadge.grade.name,
          gradeCode: item.gradeBadge.grade.code,
          stage: item.gradeBadge.grade.stage.name,
        })),
      });
    }
  );


  fastify.get(
    "/grades/:gradeCode/subjects/:subjectCode/progress",
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const paramsSchema = z.object({
        gradeCode: z.string().min(1),
        subjectCode: z.string().min(1),
      });

      const parsed = paramsSchema.safeParse(request.params);

      if (!parsed.success) {
        return reply.status(400).send({
          message: "Parâmetros inválidos.",
        });
      }

      const { gradeCode, subjectCode } = parsed.data;
      const userId = request.user.sub;

      const gradeSubject = await prisma.gradeSubject.findFirst({
        where: {
          grade: { code: gradeCode },
          subject: { code: subjectCode },
        },
        include: {
          grade: true,
          subject: true,
          achievement: true,
        },
      });

      if (!gradeSubject) {
        return reply.status(404).send({
          message: "Matéria não encontrada para este ano escolar.",
        });
      }

      const attempts = await prisma.attempt.findMany({
        where: {
          userId,
          gradeId: gradeSubject.gradeId,
          subjectId: gradeSubject.subjectId,
          status: "COMPLETED",
          mode: {
            in: ["TRAINING", "TEST"],
          },
        },
        select: {
          mode: true,
          scorePercentage: true,
          completedAt: true,
        },
        orderBy: {
          completedAt: "desc",
        },
      });

      const trainingAttempts = attempts.filter(
        (attempt) => attempt.mode === "TRAINING"
      );

      const testAttempts = attempts.filter(
        (attempt) => attempt.mode === "TEST"
      );

      const threshold = gradeSubject.achievement?.threshold ?? 70;

      const bestTrainingScore = trainingAttempts.length
        ? Math.max(...trainingAttempts.map((attempt) => attempt.scorePercentage))
        : null;

      const bestTestScore = testAttempts.length
        ? Math.max(...testAttempts.map((attempt) => attempt.scorePercentage))
        : null;

      const achievement = gradeSubject.achievement
        ? await prisma.userAchievement.findUnique({
            where: {
              userId_achievementId: {
                userId,
                achievementId: gradeSubject.achievement.id,
              },
            },
            select: {
              achievedAt: true,
            },
          })
        : null;

      return reply.send({
        grade: {
          name: gradeSubject.grade.name,
          code: gradeSubject.grade.code,
        },
        subject: {
          name: gradeSubject.subject.name,
          code: gradeSubject.subject.code,
        },
        threshold,
        training: {
          attempts: trainingAttempts.length,
          bestScore: bestTrainingScore,
          passed: bestTrainingScore !== null && bestTrainingScore >= threshold,
        },
        test: {
          attempts: testAttempts.length,
          bestScore: bestTestScore,
          passed: bestTestScore !== null && bestTestScore >= threshold,
        },
        achievement: {
          unlocked: achievement !== null,
          achievedAt: achievement?.achievedAt ?? null,
        },
      });
    }
  );

};

export default attemptsRoutes;
