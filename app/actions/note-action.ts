import prisma from '@/lib/prisma';
import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function getNotes() {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }
  const notes = await prisma.note.findMany({
    where: { userId: userId },
    orderBy: { updatedAt: 'desc' },
  });
  return notes;
}
