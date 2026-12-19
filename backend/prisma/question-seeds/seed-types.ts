export type EducationStageCode =
  | "fundamental-1"
  | "fundamental-2"
  | "ensino-medio";

export type QuestionDifficulty = "EASY" | "MEDIUM" | "HARD";

export type QuestionUnit =
  | "NUMEROS"
  | "ALGEBRA"
  | "GEOMETRIA"
  | "GRANDEZAS_E_MEDIDAS"
  | "PROBABILIDADE_E_ESTATISTICA";

export interface SeedOption {
  id: string;
  text: string;
  isCorrect: boolean;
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
