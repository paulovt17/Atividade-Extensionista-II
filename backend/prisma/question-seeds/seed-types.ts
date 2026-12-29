
export type EducationStageCode =
  | "fundamental-1"
  | "fundamental-2"
  | "ensino-medio";

export type QuestionDifficulty = "EASY" | "MEDIUM" | "HARD";

import type { QuestionUnit as PrismaQuestionUnit } from "../../generated/prisma/enums.js";

export type QuestionUnit = PrismaQuestionUnit;

export interface SeedOption {
  id: string;
  text: string;
  isCorrect: boolean;
  displayOrder: number;
}

export interface SeedQuestion {
  id: string;
  unit: QuestionUnit;
  statement: string;
  explanation: string;
  difficulty: QuestionDifficulty;
  timeLimitSeconds: number;
  options: readonly SeedOption[];
}

export interface QuestionSeedSet {
  stageCode: EducationStageCode;
  gradeCode: string;
  subjectCode: string;
  questions: readonly SeedQuestion[];
}
