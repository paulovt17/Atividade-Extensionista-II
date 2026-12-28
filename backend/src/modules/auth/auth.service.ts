
import argon2 from "argon2";
import { prisma } from "../../lib/prisma.js";
import type { LoginInput, RegisterInput } from "./auth.schemas.js";

export async function registerUser(data: RegisterInput) {
  // Verifica se o e-mail já está cadastrado
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  });

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  // Gera o hash da senha
  const passwordHash = await argon2.hash(data.password);

  // Cria o usuário no banco de dados
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  });

  return user;
}

export async function authenticateUser(data: LoginInput) {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  });

  if (!user || !(await argon2.verify(user.passwordHash, data.password))) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}


export async function getAuthenticatedUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  });

  return user;
}

export async function deleteUserAccount(userId: string) {
  await prisma.$transaction(async (transaction) => {
    // Remove as tentativas e seus registros relacionados.
    await transaction.attempt.deleteMany({
      where: {
        userId,
      },
    });

    // Remove a conta e as conquistas vinculadas ao usuário.
    await transaction.user.delete({
      where: {
        id: userId,
      },
    });
  });
}

