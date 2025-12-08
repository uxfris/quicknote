'use server';

import prisma from '@/lib/prisma';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { Note } from '@prisma/client';

type State = {
  success?: boolean;
  message?: string;
};

export async function getNotes(): Promise<Note[]> {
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

export async function createNote(prev: State, formData: FormData): Promise<State> {
  const { userId } = await auth();
  if (!userId) {
    redirect('/sign-in');
  }

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if (!title || title.trim().length === 0) {
    return {
      success: false,
      message: 'Title is required',
    };
  }

  // Ensure user exists in database before creating note
  const client = await clerkClient();
  const clerkUser = await client.users.getUser(userId);

  await prisma.user.upsert({
    where: { id: userId },
    update: {},
    create: {
      id: userId,
      email: clerkUser.emailAddresses[0]?.emailAddress || '',
      name:
        clerkUser.firstName && clerkUser.lastName
          ? `${clerkUser.firstName} ${clerkUser.lastName}`
          : clerkUser.firstName || clerkUser.lastName || null,
      imageUrl: clerkUser.imageUrl || null,
    },
  });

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

export async function updateNote(id: string, prev: State, formData: FormData): Promise<State> {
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
    return {
      success: false,
      message: 'Note not found',
    };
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
    return {
      success: false,
      message: 'Note not found',
    };
  }

  await prisma.note.delete({
    where: { id: id },
  });

  revalidatePath('/notes');
  return {
    success: true,
    message: 'Note deleted',
  };
}
