import { PrismaClient } from '../app/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Clean existing data
  await prisma.note.deleteMany();
  await prisma.user.deleteMany();

  // Create fake user (simulate Clerk user)
  const user = await prisma.user.create({
    data: {
      id: 'user_36VYWlTXsmasB2tn6VdyYpmASZi',
      email: 'john@example.com',
      name: 'John Doe',
    },
  });

  // Create notes
  const notes = [
    {
      title: 'Welcome to QuickNote',
      content: 'This is your first note 🚀',
    },
    {
      title: 'Tech stack',
      content: 'Next.js, Prisma, Clerk, Tailwind',
    },
    {
      title: 'Idea',
      content: 'Build something small every day',
    },
  ];

  for (const note of notes) {
    await prisma.note.create({
      data: {
        ...note,
        userId: user.id,
      },
    });
  }

  console.log('✅ Seed completed');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
