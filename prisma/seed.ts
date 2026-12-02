import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@academia.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@academia.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  await prisma.curso.createMany({
    data: [
      {
        nombre: 'Matemática I',
        descripcion: 'Álgebra y geometría básica.',
        creditos: 4,
        cupos: 30,
      },
      {
        nombre: 'Historia Universal',
        descripcion: 'De la antigüedad al siglo XX.',
        creditos: 3,
        cupos: 25,
      },
    ],
    skipDuplicates: true,
  });

  console.log('Seed completado. Usuario admin: admin@academia.com / Admin123!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
