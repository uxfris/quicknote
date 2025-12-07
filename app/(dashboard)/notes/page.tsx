import NoteList from '@/components/notes/notes-list';
import NotesSkeleton from '@/components/notes/notes-skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Suspense } from 'react';

export default function Notes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Notes</h1>
        <Link href="/notes/new">
          <Button>New Note</Button>
        </Link>
      </div>
      <Suspense fallback={<NotesSkeleton />}>
        <NoteList />
      </Suspense>
    </div>
  );
}
