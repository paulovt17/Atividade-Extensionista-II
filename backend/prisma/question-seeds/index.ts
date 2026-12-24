import { prisma } from "../../src/lib/prisma.js";
import { allQuestions } from "./fundamental-1/1-ano/matematica.js";
import { questions as portuguesPrimeiroAnoQuestions } from "./fundamental-1/1-ano/portugues.js";
import { questions as cienciasPrimeiroAnoQuestions } from "./fundamental-1/1-ano/ciencias.js";
import { questions as matematicaSegundoAnoQuestions } from "./fundamental-1/2-ano/matematica.js";
import { questions as portuguesSegundoAnoQuestions } from "./fundamental-1/2-ano/portugues.js";
import { questions as cienciasSegundoAnoQuestions } from "./fundamental-1/2-ano/ciencias.js";
import { questions as matematicaTerceiroAnoQuestions } from "./fundamental-1/3-ano/matematica.js";
import { questions as portuguesTerceiroAnoQuestions } from "./fundamental-1/3-ano/portugues.js";
import { questions as cienciasTerceiroAnoQuestions } from "./fundamental-1/3-ano/ciencias.js";
import { questions as matematicaQuartoAnoQuestions } from "./fundamental-1/4-ano/matematica.js";
import { questions as portuguesQuartoAnoQuestions } from "./fundamental-1/4-ano/portugues.js";
import { questions as cienciasQuartoAnoQuestions } from "./fundamental-1/4-ano/ciencias.js";
import { questions as matematicaQuintoAnoQuestions } from "./fundamental-1/5-ano/matematica.js";
import { questions as portuguesQuintoAnoQuestions } from "./fundamental-1/5-ano/portugues.js";
import { questions as cienciasQuintoAnoQuestions } from "./fundamental-1/5-ano/ciencias.js";
import { questions as em1MatematicaQuestions } from "./ensino-medio/1-serie/matematica.js";
import { questions as em1FisicaQuestions } from "./ensino-medio/1-serie/fisica.js";
import { questions as em1QuimicaQuestions } from "./ensino-medio/1-serie/quimica.js";
import { questions as em1BiologiaQuestions } from "./ensino-medio/1-serie/biologia.js";
import { questions as em1SociologiaQuestions } from "./ensino-medio/1-serie/sociologia.js";
import { questions as em1FilosofiaQuestions } from "./ensino-medio/1-serie/filosofia.js";
import { questions as em1GeografiaQuestions } from "./ensino-medio/1-serie/geografia.js";
import { questions as em1HistoriaQuestions } from "./ensino-medio/1-serie/historia.js";
import { questions as em1PortuguesQuestions } from "./ensino-medio/1-serie/portugues.js";
import { questions as em1InglesQuestions } from "./ensino-medio/1-serie/ingles.js";
import { questions as em2MatematicaQuestions } from "./ensino-medio/2-serie/matematica.js";
import { questions as em2FisicaQuestions } from "./ensino-medio/2-serie/fisica.js";
import { questions as em2QuimicaQuestions } from "./ensino-medio/2-serie/quimica.js";
import { questions as em2BiologiaQuestions } from "./ensino-medio/2-serie/biologia.js";
import { questions as em2SociologiaQuestions } from "./ensino-medio/2-serie/sociologia.js";
import { questions as em2FilosofiaQuestions } from "./ensino-medio/2-serie/filosofia.js";
import { questions as em2GeografiaQuestions } from "./ensino-medio/2-serie/geografia.js";
import { questions as em2HistoriaQuestions } from "./ensino-medio/2-serie/historia.js";
import { questions as em2PortuguesQuestions } from "./ensino-medio/2-serie/portugues.js";
import { questions as em2InglesQuestions } from "./ensino-medio/2-serie/ingles.js";
import { questions as em3MatematicaQuestions } from "./ensino-medio/3-serie/matematica.js";
import { questions as em3FisicaQuestions } from "./ensino-medio/3-serie/fisica.js";
import { questions as em3QuimicaQuestions } from "./ensino-medio/3-serie/quimica.js";
import { questions as em3BiologiaQuestions } from "./ensino-medio/3-serie/biologia.js";
import { questions as em3SociologiaQuestions } from "./ensino-medio/3-serie/sociologia.js";
import { questions as em3FilosofiaQuestions } from "./ensino-medio/3-serie/filosofia.js";
import { questions as em3GeografiaQuestions } from "./ensino-medio/3-serie/geografia.js";
import { questions as em3HistoriaQuestions } from "./ensino-medio/3-serie/historia.js";
import { questions as em3PortuguesQuestions } from "./ensino-medio/3-serie/portugues.js";
import { questions as em3InglesQuestions } from "./ensino-medio/3-serie/ingles.js";
import { questions as matematica6AnoQuestions } from "./fundamental-2/6-ano/matematica.js";
import { questions as portugues6AnoQuestions } from "./fundamental-2/6-ano/portugues.js";
import { questions as ciencias6AnoQuestions } from "./fundamental-2/6-ano/ciencias.js";
import { questions as historia6AnoQuestions } from "./fundamental-2/6-ano/historia.js";
import { questions as geografia6AnoQuestions } from "./fundamental-2/6-ano/geografia.js";
import { questions as matematica7AnoQuestions } from "./fundamental-2/7-ano/matematica.js";
import { questions as portugues7AnoQuestions } from "./fundamental-2/7-ano/portugues.js";
import { questions as ciencias7AnoQuestions } from "./fundamental-2/7-ano/ciencias.js";
import { questions as historia7AnoQuestions } from "./fundamental-2/7-ano/historia.js";
import { questions as geografia7AnoQuestions } from "./fundamental-2/7-ano/geografia.js";
import { questions as matematica8AnoQuestions } from "./fundamental-2/8-ano/matematica.js";
import { questions as portugues8AnoQuestions } from "./fundamental-2/8-ano/portugues.js";
import { questions as ciencias8AnoQuestions } from "./fundamental-2/8-ano/ciencias.js";
import { questions as historia8AnoQuestions } from "./fundamental-2/8-ano/historia.js";
import { questions as geografia8AnoQuestions } from "./fundamental-2/8-ano/geografia.js";
import { questions as matematica9AnoQuestions } from "./fundamental-2/9-ano/matematica.js";
import { questions as portugues9AnoQuestions } from "./fundamental-2/9-ano/portugues.js";
import { questions as ciencias9AnoQuestions } from "./fundamental-2/9-ano/ciencias.js";
import { questions as historia9AnoQuestions } from "./fundamental-2/9-ano/historia.js";
import { questions as geografia9AnoQuestions } from "./fundamental-2/9-ano/geografia.js";
import type {
  QuestionSeedSet,
  SeedQuestion,
} from "./seed-types.js";

const registeredSets: readonly QuestionSeedSet[] = [
  {
    stageCode: "fundamental-1",
    gradeCode: "1-ano",
    subjectCode: "matematica",
    questions: allQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "1-ano",
    subjectCode: "portugues",
    questions: portuguesPrimeiroAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "1-ano",
    subjectCode: "ciencias",
    questions: cienciasPrimeiroAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "2-ano",
    subjectCode: "matematica",
    questions: matematicaSegundoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "2-ano",
    subjectCode: "portugues",
    questions: portuguesSegundoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "2-ano",
    subjectCode: "ciencias",
    questions: cienciasSegundoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "3-ano",
    subjectCode: "matematica",
    questions: matematicaTerceiroAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "3-ano",
    subjectCode: "portugues",
    questions: portuguesTerceiroAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "3-ano",
    subjectCode: "ciencias",
    questions: cienciasTerceiroAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "4-ano",
    subjectCode: "matematica",
    questions: matematicaQuartoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "4-ano",
    subjectCode: "portugues",
    questions: portuguesQuartoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "4-ano",
    subjectCode: "ciencias",
    questions: cienciasQuartoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "5-ano",
    subjectCode: "matematica",
    questions: matematicaQuintoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "5-ano",
    subjectCode: "portugues",
    questions: portuguesQuintoAnoQuestions,
  },
  {
    stageCode: "fundamental-1",
    gradeCode: "5-ano",
    subjectCode: "ciencias",
    questions: cienciasQuintoAnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "6-ano",
    subjectCode: "matematica",
    questions: matematica6AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "6-ano",
    subjectCode: "portugues",
    questions: portugues6AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "6-ano",
    subjectCode: "ciencias",
    questions: ciencias6AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "6-ano",
    subjectCode: "historia",
    questions: historia6AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "6-ano",
    subjectCode: "geografia",
    questions: geografia6AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "7-ano",
    subjectCode: "matematica",
    questions: matematica7AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "7-ano",
    subjectCode: "portugues",
    questions: portugues7AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "7-ano",
    subjectCode: "ciencias",
    questions: ciencias7AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "7-ano",
    subjectCode: "historia",
    questions: historia7AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "7-ano",
    subjectCode: "geografia",
    questions: geografia7AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "8-ano",
    subjectCode: "matematica",
    questions: matematica8AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "8-ano",
    subjectCode: "portugues",
    questions: portugues8AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "8-ano",
    subjectCode: "ciencias",
    questions: ciencias8AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "8-ano",
    subjectCode: "historia",
    questions: historia8AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "8-ano",
    subjectCode: "geografia",
    questions: geografia8AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "9-ano",
    subjectCode: "matematica",
    questions: matematica9AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "9-ano",
    subjectCode: "portugues",
    questions: portugues9AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "9-ano",
    subjectCode: "ciencias",
    questions: ciencias9AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "9-ano",
    subjectCode: "historia",
    questions: historia9AnoQuestions,
  },
  {
    stageCode: "fundamental-2",
    gradeCode: "9-ano",
    subjectCode: "geografia",
    questions: geografia9AnoQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "matematica",
    questions: em1MatematicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "fisica",
    questions: em1FisicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "quimica",
    questions: em1QuimicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "biologia",
    questions: em1BiologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "sociologia",
    questions: em1SociologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "filosofia",
    questions: em1FilosofiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "geografia",
    questions: em1GeografiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "historia",
    questions: em1HistoriaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "portugues",
    questions: em1PortuguesQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "1-serie",
    subjectCode: "ingles",
    questions: em1InglesQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "matematica",
    questions: em2MatematicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "fisica",
    questions: em2FisicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "quimica",
    questions: em2QuimicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "biologia",
    questions: em2BiologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "sociologia",
    questions: em2SociologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "filosofia",
    questions: em2FilosofiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "geografia",
    questions: em2GeografiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "historia",
    questions: em2HistoriaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "portugues",
    questions: em2PortuguesQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "2-serie",
    subjectCode: "ingles",
    questions: em2InglesQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "matematica",
    questions: em3MatematicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "fisica",
    questions: em3FisicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "quimica",
    questions: em3QuimicaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "biologia",
    questions: em3BiologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "sociologia",
    questions: em3SociologiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "filosofia",
    questions: em3FilosofiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "geografia",
    questions: em3GeografiaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "historia",
    questions: em3HistoriaQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "portugues",
    questions: em3PortuguesQuestions,
  },
  {
    stageCode: "ensino-medio",
    gradeCode: "3-serie",
    subjectCode: "ingles",
    questions: em3InglesQuestions,
  },
];

export interface SeedSetReport {
  stageCode: string;
  gradeCode: string;
  subjectCode: string;
  expected: number;
  loaded: number;
  active: number;
  invalid: number;
  errors: string[];
}

function validateQuestionSet(set: QuestionSeedSet): string[] {
  const errors: string[] = [];
  const context = `${set.stageCode}/${set.gradeCode}/${set.subjectCode}`;

  if (
    !set.stageCode?.trim() ||
    !["fundamental-1", "fundamental-2", "ensino-medio"].includes(
      set.stageCode
    )
  ) {
    errors.push(
      `Etapa escolar inválida ou não informada: "${set.stageCode ?? ""}".`
    );
  }

  if (!set.gradeCode?.trim()) {
    errors.push("Ano/série não informado.");
  }

  if (!set.subjectCode?.trim()) {
    errors.push("Matéria não informada.");
  }

  if (set.questions.length !== 30) {
    errors.push(
      `${context}: esperado exatamente 30 questões; encontrado ${set.questions.length}.`
    );
  }

  const questionIds = new Set<string>();
  const optionIds = new Set<string>();
  const statements = new Set<string>();

  set.questions.forEach((question: SeedQuestion, index: number) => {
    const position = index + 1;
    const questionLabel = `Questão ${position}`;

    if (!question.id?.trim()) {
      errors.push(`${context}: ${questionLabel} não possui ID.`);
    } else if (questionIds.has(question.id)) {
      errors.push(
        `${context}: ${questionLabel} usa o ID duplicado "${question.id}".`
      );
    } else {
      questionIds.add(question.id);
    }

    if (!question.statement?.trim()) {
      errors.push(`${context}: ${questionLabel} possui enunciado vazio.`);
    } else {
      const normalizedStatement = question.statement
        .trim()
        .replace(/\s+/g, " ")
        .toLocaleLowerCase("pt-BR");

      if (statements.has(normalizedStatement)) {
        errors.push(
          `${context}: ${questionLabel} possui enunciado duplicado dentro do conjunto.`
        );
      } else {
        statements.add(normalizedStatement);
      }
    }

    if (!question.explanation?.trim()) {
      errors.push(`${context}: ${questionLabel} possui explicação vazia.`);
    }

    if (!["EASY", "MEDIUM", "HARD"].includes(question.difficulty)) {
      errors.push(
        `${context}: ${questionLabel} possui dificuldade inválida "${question.difficulty}".`
      );
    }

    if (
      !Number.isInteger(question.timeLimitSeconds) ||
      question.timeLimitSeconds <= 0
    ) {
      errors.push(
        `${context}: ${questionLabel} possui tempo de resposta inválido "${question.timeLimitSeconds}".`
      );
    }

    if (question.options.length !== 5) {
      errors.push(
        `${context}: ${questionLabel} (${question.id}) deve possuir 5 alternativas; encontrado ${question.options.length}.`
      );
    }

    const correctOptions = question.options.filter(
      (option) => option.isCorrect
    );

    if (correctOptions.length !== 1) {
      errors.push(
        `${context}: ${questionLabel} (${question.id}) deve possuir exatamente 1 alternativa correta; encontrado ${correctOptions.length}.`
      );
    }

    question.options.forEach((option, optionIndex) => {
      const optionLabel = `Alternativa ${optionIndex + 1} da questão ${position}`;

      if (!option.id?.trim()) {
        errors.push(`${context}: ${optionLabel} não possui ID.`);
      } else if (optionIds.has(option.id)) {
        errors.push(
          `${context}: ${optionLabel} usa o ID duplicado "${option.id}".`
        );
      } else {
        optionIds.add(option.id);
      }

      if (!option.text?.trim()) {
        errors.push(`${context}: ${optionLabel} possui texto vazio.`);
      }
    });
  });

  return errors;
}

export async function runQuestionSeeds(
  sets: readonly QuestionSeedSet[] = registeredSets
): Promise<SeedSetReport[]> {
  const reports: SeedSetReport[] = [];

  for (const set of sets) {
    const context = `${set.stageCode}/${set.gradeCode}/${set.subjectCode}`;
    const errors = validateQuestionSet(set);

    if (errors.length > 0) {
      console.error(`\nConjunto inválido: ${context}`);
      errors.forEach((error) => console.error(`- ${error}`));

      reports.push({
        stageCode: set.stageCode,
        gradeCode: set.gradeCode,
        subjectCode: set.subjectCode,
        expected: 30,
        loaded: 0,
        active: 0,
        invalid: errors.length,
        errors,
      });
      continue;
    }

    const gradeSubject = await prisma.gradeSubject.findFirst({
      where: {
        grade: {
          code: set.gradeCode,
          stage: { code: set.stageCode },
        },
        subject: { code: set.subjectCode },
      },
    });

    if (!gradeSubject) {
      const error =
        `${context}: associação entre etapa/ano/série e matéria não encontrada. ` +
        "Execute primeiro o seed principal.";

      console.error(`\nConjunto não carregado: ${context}`);
      console.error(`- ${error}`);

      reports.push({
        stageCode: set.stageCode,
        gradeCode: set.gradeCode,
        subjectCode: set.subjectCode,
        expected: 30,
        loaded: 0,
        active: 0,
        invalid: 1,
        errors: [error],
      });
      continue;
    }

    await prisma.$transaction(async (transaction) => {
      for (const question of set.questions) {
        await transaction.question.upsert({
          where: { id: question.id },
          update: {
            gradeSubjectId: gradeSubject.id,
            unit: question.unit,
            statement: question.statement,
            explanation: question.explanation,
            difficulty: question.difficulty,
            timeLimitSeconds: question.timeLimitSeconds,
            isActive: true,
          },
          create: {
            id: question.id,
            gradeSubjectId: gradeSubject.id,
            unit: question.unit,
            statement: question.statement,
            explanation: question.explanation,
            difficulty: question.difficulty,
            timeLimitSeconds: question.timeLimitSeconds,
            isActive: true,
          },
        });

        // Atualiza alternativas conhecidas sem excluir registros antigos.
        // As alternativas antigas podem ter sido preservadas em snapshots de tentativas.
        for (const [index, option] of question.options.entries()) {
          await transaction.answerOption.upsert({
            where: { id: option.id },
            update: {
              questionId: question.id,
              text: option.text,
              isCorrect: option.isCorrect,
              displayOrder: index + 1,
            },
            create: {
              id: option.id,
              questionId: question.id,
              text: option.text,
              isCorrect: option.isCorrect,
              displayOrder: index + 1,
            },
          });
        }
      }
    });

    const active = await prisma.question.count({
      where: {
        gradeSubjectId: gradeSubject.id,
        isActive: true,
      },
    });

    reports.push({
      stageCode: set.stageCode,
      gradeCode: set.gradeCode,
      subjectCode: set.subjectCode,
      expected: 30,
      loaded: set.questions.length,
      active,
      invalid: 0,
      errors: [],
    });

    console.log(
      `Conjunto carregado: ${context} | esperado=${30} carregado=${set.questions.length} ativo=${active} inválido=0`
    );
  }

  return reports;
}

async function main() {
  await runQuestionSeeds();
}

main()
  .catch((error) => {
    console.error("Erro ao executar os seeds de questões:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
