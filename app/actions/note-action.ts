'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

type FormActionState = {
  success: boolean;
  message: string;
};

export async function getNotes() {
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

export async function createNote(formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if (!title || title.trim().length === 0) {
    throw new Error('Title is required');
  }
  await prisma.note.create({
    data: {
      title,
      content,
      userId,
    },
  });
  revalidatePath('/notes');
  redirect('/notes');
}

export async function getDetailNote(id: string) {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }
  const note = await prisma.note.findUnique({
    where: {
      id: id,
      userId: userId,
    },
  });
  return note;
}

export async function updateNote(id: string, formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  const note = await prisma.note.findUnique({
    where: { id: id },
  });

  if (!note || note.userId != userId) {
    throw new Error('Note not found');
  }

  await prisma.note.update({
    where: {
      id: id,
    },
    data: {
      title: title.trim(),
      content: content?.trim() || null,
    },
  });
  revalidatePath('/notes');
  revalidatePath(`/notes/${id}`);
  redirect(`/notes/${id}`);
}

export async function deleteNote(id: string) {
  const { userId } = await auth();
  if (!userId) {
    redirect('/log-in');
  }

  const note = await prisma.note.findUnique({
    where: { id: id },
  });

  if (!note || note.userId != userId) {
    throw new Error('Note not found');
  }

  await prisma.note.delete({
    where: { id: id },
  });

  revalidatePath('/notes');
}
