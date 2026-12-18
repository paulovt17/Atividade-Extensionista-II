
import { prisma } from "../../lib/prisma.js";

export async function checkSubjectAchievement(
  userId: string,
  gradeId: string,
  subjectId: string
) {
  const gradeSubject = await prisma.gradeSubject.findUnique({
    where: {
      gradeId_subjectId: {
        gradeId,
        subjectId,
      },
    },
    include: {
      achievement: true,
    },
  });

  if (!gradeSubject?.achievement) {
    return;
  }

  const attempts = await prisma.attempt.findMany({
    where: {
      userId,
      gradeId,
      subjectId,
      status: "COMPLETED",
      scorePercentage: {
        gte: gradeSubject.achievement.threshold,
      },
      mode: {
        in: ["TRAINING", "TEST"],
      },
    },
    select: {
      mode: true,
    },
  });

  const passedTraining = attempts.some(
    (attempt) => attempt.mode === "TRAINING"
  );

  const passedTest = attempts.some(
    (attempt) => attempt.mode === "TEST"
  );

  if (!passedTraining || !passedTest) {
    return;
  }

  await prisma.userAchievement.upsert({
    where: {
      userId_achievementId: {
        userId,
        achievementId: gradeSubject.achievement.id,
      },
    },
    update: {},
    create: {
      userId,
      achievementId: gradeSubject.achievement.id,
    },
  });

  await checkGradeBadge(userId, gradeId);
}

async function checkGradeBadge(userId: string, gradeId: string) {
  const grade = await prisma.grade.findUnique({
    where: { id: gradeId },
    include: {
      subjects: {
        include: {
          achievement: true,
        },
      },
      gradeBadge: true,
    },
  });

  if (!grade?.gradeBadge || grade.subjects.length === 0) {
    return;
  }

  const achievementIds = grade.subjects
    .map((item) => item.achievement?.id)
    .filter((id): id is string => Boolean(id));

  if (achievementIds.length !== grade.subjects.length) {
    return;
  }

  const earnedAchievements = await prisma.userAchievement.count({
    where: {
      userId,
      achievementId: {
        in: achievementIds,
      },
    },
  });

  if (earnedAchievements !== achievementIds.length) {
    return;
  }

  await prisma.userGradeBadge.upsert({
    where: {
      userId_gradeBadgeId: {
        userId,
        gradeBadgeId: grade.gradeBadge.id,
      },
    },
    update: {},
    create: {
      userId,
      gradeBadgeId: grade.gradeBadge.id,
    },
  });
}

export async function checkAttemptAchievements(
  attemptId: string,
  userId: string
) {
  const attempt = await prisma.attempt.findFirst({
    where: {
      id: attemptId,
      userId,
      status: "COMPLETED",
    },
    select: {
      gradeId: true,
      subjectId: true,
      mode: true,
    },
  });

  if (
    !attempt ||
    !attempt.subjectId ||
    !["TRAINING", "TEST"].includes(attempt.mode)
  ) {
    return;
  }

  await checkSubjectAchievement(
    userId,
    attempt.gradeId,
    attempt.subjectId
  );
}

