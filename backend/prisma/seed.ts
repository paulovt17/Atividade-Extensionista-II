
import { prisma } from "../src/lib/prisma.js";

const stages = [
  {
    name: "Ensino Fundamental 1",
    code: "fundamental-1",
    type: "FUNDAMENTAL_1" as const,
    grades: [
      { name: "1º ano", code: "1-ano", sortOrder: 1 },
      { name: "2º ano", code: "2-ano", sortOrder: 2 },
      { name: "3º ano", code: "3-ano", sortOrder: 3 },
      { name: "4º ano", code: "4-ano", sortOrder: 4 },
      { name: "5º ano", code: "5-ano", sortOrder: 5 },
    ],
  },
  {
    name: "Ensino Fundamental 2",
    code: "fundamental-2",
    type: "FUNDAMENTAL_2" as const,
    grades: [
      { name: "6º ano", code: "6-ano", sortOrder: 1 },
      { name: "7º ano", code: "7-ano", sortOrder: 2 },
      { name: "8º ano", code: "8-ano", sortOrder: 3 },
      { name: "9º ano", code: "9-ano", sortOrder: 4 },
    ],
  },
  {
    name: "Ensino Médio",
    code: "ensino-medio",
    type: "HIGH_SCHOOL" as const,
    grades: [
      { name: "1ª série", code: "1-serie", sortOrder: 1 },
      { name: "2ª série", code: "2-serie", sortOrder: 2 },
      { name: "3ª série", code: "3-serie", sortOrder: 3 },
    ],
  },
];

const subjectGroups = {
  FUNDAMENTAL_1: [
    { name: "Português", code: "portugues" },
    { name: "Matemática", code: "matematica" },
    { name: "Ciências", code: "ciencias" },
  ],
  FUNDAMENTAL_2: [
    { name: "Português", code: "portugues" },
    { name: "Matemática", code: "matematica" },
    { name: "Ciências", code: "ciencias" },
    { name: "História", code: "historia" },
    { name: "Geografia", code: "geografia" },
  ],
  HIGH_SCHOOL: [
    { name: "Português", code: "portugues" },
    { name: "Matemática", code: "matematica" },
    { name: "História", code: "historia" },
    { name: "Geografia", code: "geografia" },
    { name: "Filosofia", code: "filosofia" },
    { name: "Sociologia", code: "sociologia" },
    { name: "Física", code: "fisica" },
    { name: "Química", code: "quimica" },
    { name: "Biologia", code: "biologia" },
    { name: "Inglês", code: "ingles" },
  ],
};

async function main() {
  let totalGrades = 0;
  let totalAssociations = 0;

  for (const stageData of stages) {
    const stage = await prisma.educationStage.upsert({
      where: { code: stageData.code },
      update: {
        name: stageData.name,
        type: stageData.type,
      },
      create: {
        name: stageData.name,
        code: stageData.code,
        type: stageData.type,
        sortOrder: stages.indexOf(stageData) + 1,
      },
    });

    const subjects = subjectGroups[stageData.type];

    for (const subjectData of subjects) {
      await prisma.subject.upsert({
        where: { code: subjectData.code },
        update: { name: subjectData.name },
        create: subjectData,
      });
    }

    for (const gradeData of stageData.grades) {
      const grade = await prisma.grade.upsert({
        where: { code: gradeData.code },
        update: {
          name: gradeData.name,
          sortOrder: gradeData.sortOrder,
          stageId: stage.id,
        },
        create: {
          ...gradeData,
          stageId: stage.id,
        },
      });

      totalGrades++;

      for (const subjectData of subjects) {
        const subject = await prisma.subject.findUniqueOrThrow({
          where: { code: subjectData.code },
        });

        const gradeSubject = await prisma.gradeSubject.upsert({
          where: {
            gradeId_subjectId: {
              gradeId: grade.id,
              subjectId: subject.id,
            },
          },
          update: {},
          create: {
            gradeId: grade.id,
            subjectId: subject.id,
          },
        });

        await prisma.achievement.upsert({
          where: { gradeSubjectId: gradeSubject.id },
          update: {
            name: `${subject.name} - ${grade.name}`,
            description: `Conquiste pelo menos 70% no treino e no teste de ${subject.name}.`,
            threshold: 70,
          },
          create: {
            gradeSubjectId: gradeSubject.id,
            name: `${subject.name} - ${grade.name}`,
            description: `Conquiste pelo menos 70% no treino e no teste de ${subject.name}.`,
            threshold: 70,
          },
        });

        totalAssociations++;
      }

      await prisma.gradeBadge.upsert({
        where: { gradeId: grade.id },
        update: {
          name: `Insígnia do ${grade.name}`,
          description: `Conclua todas as matérias do ${grade.name}.`,
        },
        create: {
          gradeId: grade.id,
          name: `Insígnia do ${grade.name}`,
          description: `Conclua todas as matérias do ${grade.name}.`,
        },
      });
    }
  }

  console.log("Cadastro inicial concluído!");
  console.log(`Etapas escolares: ${stages.length}`);
  console.log(`Anos/séries: ${totalGrades}`);
  console.log(`Associações entre matérias e anos/séries: ${totalAssociations}`);
  console.log(`Conquistas e insígnias cadastradas.`);
}

main()
  .catch((error) => {
    console.error("Erro ao executar o seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
