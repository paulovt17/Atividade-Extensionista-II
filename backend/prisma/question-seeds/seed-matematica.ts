
import { prisma } from "../../src/lib/prisma.js";
import { allQuestions } from "./fundamental-1/1-ano/matematica.js";

async function main() {
  const gradeSubject = await prisma.gradeSubject.findFirst({
    where: {
      grade: { code: "1-ano" },
      subject: { code: "matematica" },
    },
  });

  if (!gradeSubject) {
    throw new Error(
      "Associação entre 1º ano e Matemática não encontrada. Execute primeiro o seed principal."
    );
  }

  for (const questionData of allQuestions) {
    const { id, unit, statement, explanation, difficulty, timeLimitSeconds, options } =
      questionData;

    await prisma.question.upsert({
      where: { id },
      update: {
        gradeSubjectId: gradeSubject.id,
        unit,
        statement,
        explanation,
        difficulty,
        timeLimitSeconds,
        isActive: true,
      },
      create: {
        id,
        gradeSubjectId: gradeSubject.id,
        unit,
        statement,
        explanation,
        difficulty,
        timeLimitSeconds,
        options: {
          create: options.map((option, index) => ({
            id: option.id,
            text: option.text,
            isCorrect: option.isCorrect,
            displayOrder: index + 1,
          })),
        },
      },
    });

    // Atualiza as alternativas existentes sem apagar registros
    // que possam estar relacionados a tentativas anteriores.
    for (const [index, option] of options.entries()) {
      await prisma.answerOption.upsert({
        where: { id: option.id },
        update: {
          questionId: id,
          text: option.text,
          isCorrect: option.isCorrect,
          displayOrder: index + 1,
        },
        create: {
          id: option.id,
          questionId: id,
          text: option.text,
          isCorrect: option.isCorrect,
          displayOrder: index + 1,
        },
      });
    }
  }

  const total = await prisma.question.count({
    where: {
      gradeSubjectId: gradeSubject.id,
      isActive: true,
    },
  });

  console.log("Seed de Matemática concluído!");
  console.log(`Questões cadastradas para o 1º ano: ${total}`);
}

main()
  .catch((error) => {
    console.error("Erro ao cadastrar questões:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
