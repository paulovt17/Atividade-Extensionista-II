/*
  Warnings:

  - Added the required column `unit` to the `Question` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "QuestionUnit" AS ENUM ('NUMEROS', 'ALGEBRA', 'GEOMETRIA', 'GRANDEZAS_E_MEDIDAS', 'PROBABILIDADE_E_ESTATISTICA');

-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "unit" "QuestionUnit" NOT NULL;
