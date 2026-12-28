const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const seedPassword = process.env.SEED_PASSWORD;
  if (!seedPassword || seedPassword.length < 8) {
    throw new Error('SEED_PASSWORD env var (min 8 chars) is required before running seed-users.js.');
  }
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(seedPassword, salt);

  // Admin
  await prisma.user.upsert({
    where: { email: 'admin@axionschool.edu' },
    update: { passwordHash, role: 'ADMIN', name: 'Admin User', emailVerified: true, emailVerifiedAt: new Date() },
    create: {
      email: 'admin@axionschool.edu',
      passwordHash,
      role: 'ADMIN',
      name: 'Admin User',
      emailVerified: true,
      emailVerifiedAt: new Date()
    }
  });

  // Teacher
  await prisma.user.upsert({
    where: { email: 'anika.roy@axionschool.edu' },
    update: { passwordHash, role: 'TEACHER', name: 'Ms. Anika Roy', emailVerified: true, emailVerifiedAt: new Date() },
    create: {
      email: 'anika.roy@axionschool.edu',
      passwordHash,
      role: 'TEACHER',
      name: 'Ms. Anika Roy',
      emailVerified: true,
      emailVerifiedAt: new Date()
    }
  });

  // Parent
  await prisma.user.upsert({
    where: { email: 'lena.kim@parent.edu' },
    update: { passwordHash, role: 'PARENT', name: 'Mrs. Lena Kim', emailVerified: true, emailVerifiedAt: new Date() },
    create: {
      email: 'lena.kim@parent.edu',
      passwordHash,
      role: 'PARENT',
      name: 'Mrs. Lena Kim',
      emailVerified: true,
      emailVerifiedAt: new Date()
    }
  });

  console.log("Users seeded successfully!");
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
