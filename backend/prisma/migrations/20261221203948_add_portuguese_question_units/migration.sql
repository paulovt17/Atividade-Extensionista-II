-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "QuestionUnit" ADD VALUE 'SISTEMA_ALFABETICO';
ALTER TYPE "QuestionUnit" ADD VALUE 'CONSCIENCIA_FONOLOGICA';
ALTER TYPE "QuestionUnit" ADD VALUE 'LEITURA_INTERPRETACAO';
ALTER TYPE "QuestionUnit" ADD VALUE 'VOCABULARIO';
ALTER TYPE "QuestionUnit" ADD VALUE 'GENEROS_TEXTUAIS';
