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
import { QuestionUnit } from "../../generated/prisma/enums.js";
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


const EXPECTED_SET_COUNT = 65;
const EXPECTED_QUESTIONS_PER_SET = 30;
const EXPECTED_OPTIONS_PER_QUESTION = 5;

export interface SeedSetReport {
  stageCode: string;
  gradeCode: string;
  subjectCode: string;
  questions: number;
  options: number;
}

function getSetKey(set: QuestionSeedSet): string {
  return `${set.stageCode}|${set.gradeCode}|${set.subjectCode}`;
}

function validateQuestionSet(
  set: QuestionSeedSet,
  index: number,
): string[] {
  const errors: string[] = [];
  const prefix = `[Conjunto ${index + 1}: ${getSetKey(set)}]`;

  if (!set.stageCode?.trim()) {
    errors.push(`${prefix} stageCode vazio.`);
  }

  if (!set.gradeCode?.trim()) {
    errors.push(`${prefix} gradeCode vazio.`);
  }

  if (!set.subjectCode?.trim()) {
    errors.push(`${prefix} subjectCode vazio.`);
  }

  if (!Array.isArray(set.questions)) {
    errors.push(`${prefix} questions não é um array.`);
    return errors;
  }

  if (set.questions.length !== EXPECTED_QUESTIONS_PER_SET) {
    errors.push(
      `${prefix} esperado: ${EXPECTED_QUESTIONS_PER_SET} questões; encontrado: ${set.questions.length}.`,
    );
  }

  const questionIds = new Set<string>();
  const statements = new Set<string>();
  const validUnits = new Set<string>(Object.values(QuestionUnit));

  for (const [questionIndex, question] of set.questions.entries()) {
    const questionPrefix = `${prefix} Questão ${questionIndex + 1}`;

    if (!question.id?.trim()) {
      errors.push(`${questionPrefix}: ID vazio.`);
    } else if (questionIds.has(question.id)) {
      errors.push(`${questionPrefix}: ID duplicado dentro do conjunto (${question.id}).`);
    } else {
      questionIds.add(question.id);
    }

    if (!question.statement?.trim()) {
      errors.push(`${questionPrefix}: enunciado vazio.`);
    } else {
      const normalizedStatement = question.statement
        .trim()
        .toLocaleLowerCase("pt-BR")
        .replace(/\s+/g, " ");

      if (statements.has(normalizedStatement)) {
        errors.push(`${questionPrefix}: enunciado duplicado.`);
      } else {
        statements.add(normalizedStatement);
      }
    }

    if (!question.explanation?.trim()) {
      errors.push(`${questionPrefix}: explicação vazia.`);
    }

    if (!["EASY", "MEDIUM", "HARD"].includes(question.difficulty)) {
      errors.push(`${questionPrefix}: dificuldade inválida.`);
    }

    if (
      !Number.isInteger(question.timeLimitSeconds) ||
      question.timeLimitSeconds <= 0
    ) {
      errors.push(`${questionPrefix}: tempo de resposta inválido.`);
    }

    if (!validUnits.has(question.unit)) {
      errors.push(
        `${questionPrefix}: unidade curricular inválida (${question.unit}).`,
      );
    }

    if (!Array.isArray(question.options)) {
      errors.push(`${questionPrefix}: options não é um array.`);
      continue;
    }

    if (question.options.length !== EXPECTED_OPTIONS_PER_QUESTION) {
      errors.push(
        `${questionPrefix}: esperado ${EXPECTED_OPTIONS_PER_QUESTION} alternativas; encontrado ${question.options.length}.`,
      );
    }

    const optionIds = new Set<string>();
    let correctCount = 0;

    for (const [optionIndex, option] of question.options.entries()) {
      const optionPrefix = `${questionPrefix}, alternativa ${optionIndex + 1}`;

      if (!option.id?.trim()) {
        errors.push(`${optionPrefix}: ID vazio.`);
      } else if (optionIds.has(option.id)) {
        errors.push(`${optionPrefix}: ID duplicado (${option.id}).`);
      } else {
        optionIds.add(option.id);
      }

      if (!option.text?.trim()) {
        errors.push(`${optionPrefix}: texto vazio.`);
      }

      if (typeof option.isCorrect !== "boolean") {
        errors.push(`${optionPrefix}: isCorrect precisa ser boolean.`);
      } else if (option.isCorrect) {
        correctCount++;
      }
    }

    if (correctCount !== 1) {
      errors.push(
        `${questionPrefix}: deveria ter exatamente 1 alternativa correta; encontrado ${correctCount}.`,
      );
    }
  }

  return errors;
}

async function runQuestionSeeds(
  sets: readonly QuestionSeedSet[] = registeredSets,
): Promise<SeedSetReport[]> {
  const errors: string[] = [];
  const setKeys = new Set<string>();
  const globalQuestionIds = new Map<string, string>();
  const globalOptionIds = new Map<string, string>();

  console.log("\n========================================");
  console.log("   PRÉ-VALIDAÇÃO DO BANCO DE QUESTÕES");
  console.log("========================================\n");

  if (sets.length !== EXPECTED_SET_COUNT) {
    errors.push(
      `Quantidade de conjuntos incorreta: esperado ${EXPECTED_SET_COUNT}, encontrado ${sets.length}.`,
    );
  }

  // 1. Validação individual e global dos conteúdos.
  for (const [index, set] of sets.entries()) {
    errors.push(...validateQuestionSet(set, index));

    const setKey = getSetKey(set);

    if (setKeys.has(setKey)) {
      errors.push(`Conjunto registrado mais de uma vez: ${setKey}.`);
    } else {
      setKeys.add(setKey);
    }

    if (!Array.isArray(set.questions)) {
      continue;
    }

    for (const question of set.questions) {
      if (question.id?.trim()) {
        const previousSet = globalQuestionIds.get(question.id);

        if (previousSet) {
          errors.push(
            `ID de questão duplicado globalmente: ${question.id} (${previousSet} e ${setKey}).`,
          );
        } else {
          globalQuestionIds.set(question.id, setKey);
        }
      }

      if (!Array.isArray(question.options)) {
        continue;
      }

      for (const option of question.options) {
        if (option.id?.trim()) {
          const previousSet = globalOptionIds.get(option.id);

          if (previousSet) {
            errors.push(
              `ID de alternativa duplicado globalmente: ${option.id} (${previousSet} e ${setKey}).`,
            );
          } else {
            globalOptionIds.set(option.id, setKey);
          }
        }
      }
    }
  }

  const totalQuestions = sets.reduce(
    (total, set) =>
      total + (Array.isArray(set.questions) ? set.questions.length : 0),
    0,
  );

  const totalOptions = sets.reduce(
    (total, set) =>
      total +
      (Array.isArray(set.questions)
        ? set.questions.reduce(
            (sum, question) =>
              sum +
              (Array.isArray(question.options)
                ? question.options.length
                : 0),
            0,
          )
        : 0),
    0,
  );

  console.log(`Conjuntos registrados: ${sets.length}`);
  console.log(`Questões encontradas: ${totalQuestions}`);
  console.log(`Alternativas encontradas: ${totalOptions}`);
  console.log(`IDs de questões únicos: ${globalQuestionIds.size}`);
  console.log(`IDs de alternativas únicos: ${globalOptionIds.size}`);

  if (errors.length > 0) {
    console.error("\nERROS DE VALIDAÇÃO:");

    for (const error of errors) {
      console.error(`- ${error}`);
    }

    throw new Error(
      `Pré-validação reprovada: ${errors.length} erro(s). Nenhuma questão foi importada.`,
    );
  }

  console.log("\nConteúdo aprovado na pré-validação.");

  // 2. Conferência de todas as associações no banco.
  // Nenhuma gravação é realizada nesta etapa.
  console.log("\nConferindo associações de matérias e séries no banco...");

  const associationResults = await Promise.all(
    sets.map(async (set) => {
      const gradeSubject = await prisma.gradeSubject.findFirst({
        where: {
          grade: {
            code: set.gradeCode,
            stage: {
              code: set.stageCode,
            },
          },
          subject: {
            code: set.subjectCode,
          },
        },
        select: {
          id: true,
        },
      });

      return {
        key: getSetKey(set),
        id: gradeSubject?.id ?? null,
      };
    }),
  );

  const associationMap = new Map<string, string>();

  for (const association of associationResults) {
    if (!association.id) {
      errors.push(
        `Associação não encontrada no banco: ${association.key}.`,
      );
    } else {
      associationMap.set(association.key, association.id);
    }
  }

  if (errors.length > 0) {
    console.error("\nERROS NAS ASSOCIAÇÕES DO BANCO:");

    for (const error of errors) {
      console.error(`- ${error}`);
    }

    throw new Error(
      `Pré-validação do banco reprovada: ${errors.length} erro(s). Nenhuma questão foi importada.`,
    );
  }

    console.log(
      `Todas as ${associationMap.size} associações foram encontradas.`,
    );

    // Modo de simulação: valida tudo, mas não grava no banco.
    if (process.argv.includes("--dry-run")) {
      console.log("\n========================================");
      console.log("   SIMULAÇÃO CONCLUÍDA COM SUCESSO");
      console.log("========================================");
      console.log(`Conjuntos validados: ${sets.length}`);
      console.log(`Questões verificadas: ${totalQuestions}`);
      console.log(`Alternativas verificadas: ${totalOptions}`);
      console.log("Nenhuma questão foi importada.");
      return [];
    }

  // 3. Importação: só começa depois de todas as validações.
  console.log("\n========================================");
  console.log("   INICIANDO IMPORTAÇÃO DAS QUESTÕES");
  console.log("========================================\n");

  const reports: SeedSetReport[] = [];

  for (const set of sets) {
    const key = getSetKey(set);
    const gradeSubjectId = associationMap.get(key);

    if (!gradeSubjectId) {
      throw new Error(`Associação não disponível durante a importação: ${key}`);
    }

    // Cada conjunto é importado em uma transação própria.
    // Um erro durante um conjunto desfaz as gravações daquele conjunto.
    await prisma.$transaction(async (tx) => {
      for (const question of set.questions) {
        await tx.question.upsert({
          where: {
            id: question.id,
          },
          update: {
            statement: question.statement,
            explanation: question.explanation,
            difficulty: question.difficulty,
            timeLimitSeconds: question.timeLimitSeconds,
            unit: question.unit,
            gradeSubjectId,
            isActive: true,
          },
          create: {
            id: question.id,
            statement: question.statement,
            explanation: question.explanation,
            difficulty: question.difficulty,
            timeLimitSeconds: question.timeLimitSeconds,
            unit: question.unit,
            gradeSubjectId,
            isActive: true,
          },
        });

        for (const [index, option] of question.options.entries()) {
          const displayOrder = index + 1;

          await tx.answerOption.upsert({
            where: {
              id: option.id,
            },
            update: {
              text: option.text,
              isCorrect: option.isCorrect,
              displayOrder,
            },
            create: {
              id: option.id,
              text: option.text,
              isCorrect: option.isCorrect,
              displayOrder,
              questionId: question.id,
            },
          });
        }
      }
    });

    reports.push({
      stageCode: set.stageCode,
      gradeCode: set.gradeCode,
      subjectCode: set.subjectCode,
      questions: set.questions.length,
      options: set.questions.reduce(
        (total, question) => total + question.options.length,
        0,
      ),
    });

    console.log(
      `OK: ${key} — ${set.questions.length} questões importadas.`,
    );
  }

  console.log("\n========================================");
  console.log("   IMPORTAÇÃO CONCLUÍDA");
  console.log("========================================");
  console.log(`Conjuntos: ${reports.length}`);
  console.log(`Questões: ${totalQuestions}`);
  console.log(`Alternativas: ${totalOptions}`);

  return reports;
}

async function main(): Promise<void> {
  try {
    await runQuestionSeeds();
  } catch (error) {
    console.error("\nFALHA NA IMPORTAÇÃO:");

    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }

    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
